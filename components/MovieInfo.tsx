import { View, Text } from 'react-native'
import React from 'react'

interface MovieInfoProps {
    label: string;
    value: string | number | null;
}

const MovieInfo = ({label, value}: MovieInfoProps) => {
  return (
    <View className='flex-col items-start justify-center mt-5'>
      <Text className='text-light-200 font-normal text-sm'>{label}</Text>
      <Text className='text-light-200 font-bold text-sm'>{value || "N/A"}</Text>
    </View>
  )
}

export default MovieInfo