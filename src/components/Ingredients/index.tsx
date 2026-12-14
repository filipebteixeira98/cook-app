import { useState } from 'react'
import { ScrollView } from 'react-native'

import { Ingredient } from '../Ingredient'

import { styles } from './styles'

export function Ingredients() {
  const [selected, setSelected] = useState<string[]>([])

  function handleToggleSelectedIngredient(value: string) {
    if (selected.includes(value)) {
      return setSelected((previousState) =>
        previousState.filter((item) => item !== value)
      )
    }

    setSelected((previousState) => [...previousState, value])
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {Array.from({ length: 100 }).map((_, index) => (
        <Ingredient
          key={String(index)}
          name="Tomate"
          image=""
          selected={selected.includes(String(index))}
          onPress={() => handleToggleSelectedIngredient(String(index))}
        />
      ))}
    </ScrollView>
  )
}
