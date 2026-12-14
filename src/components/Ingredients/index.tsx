import { useState } from 'react'
import { Alert, ScrollView } from 'react-native'

import { Ingredient } from '../Ingredient'
import { Selected } from '../Selected'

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

  function handleClearSelectedIngredients() {
    Alert.alert('Limpar', 'Deseja limpar os ingredientes selecionados?', [
      {
        text: 'Cancelar',
        style: 'cancel',
      },
      {
        text: 'Sim, limpar',
        onPress: () => setSelected([]),
      },
    ])
  }

  return (
    <>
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
      {selected.length > 0 && (
        <Selected
          quantity={selected.length}
          onClear={handleClearSelectedIngredients}
          onSearch={() => {}}
        />
      )}
    </>
  )
}
