import React from 'react'
import { Text, View } from 'react-native'

const RepeatUi = ({data}:any) => {
    return (
        <View className='flex-1 relative'>
            <View className='rotate-[-70deg] w-[400px] relative left-36 bottom-16 h-[400px] rounded-[70px] bg-accent pt-10 pl-10'>
                <View className='bg-accentLigth w-full h-full rounded-[70px]'>

                </View>
            </View>
            <View className='w-[200px] relative bottom-64 right-48  h-[200px] rotate-[130deg] bg-accent pt-10 pl-10 rounded-[60px]'>
            </View>

            <View className="absolute left-[50%] top-[50%] transform translate-x-[-50%] translate-y-[-50%] w-fit">
                <Text className="text-center text-5xl font-bold text-light">
                   {data[0]}
                </Text>
                <Text className="text-center text-3xl font-semibold text-light">
                    {data[1]}
                </Text>
            </View>
        </View>
    )
}

export default RepeatUi
