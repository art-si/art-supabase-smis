import { useDictionaryOptions } from '@/hooks/core/useDictionaryOptions'
import { useUserStore } from '@/store/modules/user'
import type { SmisRiskControlLevel } from '@smis/api'
import { uniq } from 'lodash-es'

const dictionary = 'smisRiskControlLevel'

export function useRiskControlLevels() {
  const userStore = useUserStore()
  const controlLevelOptions = useDictionaryOptions<SmisRiskControlLevel>(dictionary)
  const controlLevelLabel = (value: SmisRiskControlLevel) =>
    userStore.getDictDisplayLabelByValue(dictionary, value)
  const loadControlLevelLabels = async (levels: SmisRiskControlLevel[]) => {
    await Promise.all(
      uniq(levels).map((level) => userStore.ensureDictDisplayItemLoaded(dictionary, level))
    )
  }

  return { controlLevelOptions, controlLevelLabel, loadControlLevelLabels }
}
