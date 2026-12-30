import { create } from 'mutative'
import toast from 'react-hot-toast'
import bitsFetch from '../../../Utils/bitsFetch'
import { __ } from '../../../Utils/i18nwrap'
import { fieldsByAction, selectsByAction } from './staticData'

const sources = {
  plugins: { route: 'wp_umbrella_get_plugins', needsProject: true },
  projects: { route: 'wp_umbrella_get_projects' },
  themes: { route: 'wp_umbrella_get_themes', needsProject: true }
}

let pendingFetches = 0

export const handleInput = (e, setWpUmbrellaConf) => {
  const { name, value } = e.target

  setWpUmbrellaConf(prevConf =>
    create(prevConf, draftConf => {
      draftConf[name] = value
    })
  )
}

export const handleCustomValue = (value, index, setWpUmbrellaConf) => {
  setWpUmbrellaConf(prevConf =>
    create(prevConf, draftConf => {
      if (draftConf.field_map[index]) {
        draftConf.field_map[index].customValue = value?.target?.value ?? value
      }
    })
  )
}

export const fetchSource = (source, conf, setConf, setIsLoading, silent = false) => {
  const { needsProject, route } = sources[source]
  const projectId = conf?.project_id

  pendingFetches += 1
  setIsLoading(true)

  const request = bitsFetch({ connection_id: conf?.connection_id, project_id: projectId }, route)
    .then(result => {
      if (!result?.success) {
        throw new Error(
          typeof result?.data === 'string'
            ? result.data
            : __('Cannot get the list. Try again.', 'bit-integrations')
        )
      }

      setConf(prevConf =>
        create(prevConf, draftConf => {
          if (needsProject && draftConf.project_id !== projectId) return

          draftConf.default = { ...draftConf.default, [source]: result.data || [] }
        })
      )

      return __('List refreshed', 'bit-integrations')
    })
    .finally(() => {
      pendingFetches -= 1
      setIsLoading(pendingFetches > 0)
    })

  if (silent) {
    return request.catch(error => toast.error(error.message))
  }

  return toast.promise(request, {
    error: error => error.message,
    loading: __('Loading the list...', 'bit-integrations'),
    success: message => message
  })
}

export const getActionSelects = conf =>
  (selectsByAction[conf?.mainAction] || []).filter(
    ({ when }) => !when || (when.value ? conf?.[when.key] === when.value : !!conf?.[when.key])
  )

export const fetchActionSources = (conf, setConf, setIsLoading, onlyProjectLists = false) => {
  getActionSelects(conf)
    .map(select => select.source)
    .filter(source => source && (!onlyProjectLists || sources[source].needsProject))
    .forEach(source => fetchSource(source, conf, setConf, setIsLoading, true))
}

export const getActionFields = conf => fieldsByAction[conf?.mainAction] || []

export const generateMappedField = conf => {
  const fields = getActionFields(conf)
  const requiredFields = fields.filter(fld => fld.required)

  return requiredFields.length || !fields.length
    ? requiredFields.map(fld => ({ formField: '', wpUmbrellaField: fld.key }))
    : [{ formField: '', wpUmbrellaField: '' }]
}

export const checkMappedFields = conf => {
  if (!conf?.mainAction) return false

  if (getActionSelects(conf).some(select => select.required && !conf[select.key]?.length)) {
    return false
  }

  return (conf.field_map || []).every(
    row => row.formField && row.wpUmbrellaField && (row.formField !== 'custom' || row.customValue)
  )
}
