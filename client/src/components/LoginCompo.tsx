import Feather from '@expo/vector-icons/Feather';
import React from 'react';
import { Keyboard, KeyboardAvoidingView, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import RepeatUi from './common/repeatUi';


const LoginCompo = () => {
  return (
    <KeyboardAvoidingView className='flex-1'>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView className='flex-1'>
          <RepeatUi data={['LOGIN', 'PREESWALA']} />

          <View className='bg-white flex-1 rounded-t-[40px]'>
            <View className='flex-1 justify-center px-10'>
              <View className='flex-row items-center gap-3 border-b border-accent py-1 w-full'>
                <Feather name="phone-call" size={22} color="black" />
                <TextInput placeholder='Enter phone number' className='w-[89%]' />
              </View>
              <TouchableOpacity className='mt-5 bg-primary py-4 rounded-xl'>
                <Text className='text-center text-light font-semibold text-xl'>Submit</Text>
              </TouchableOpacity>
              <View className='w-full items-end mt-3'>
                <Text className='font-semibold  text-gray-500'>Don't have account? <Text className='font-semibold color-secondary'>Sign In</Text></Text>
              </View>
            </View>
          </View>


        </SafeAreaView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  )
}

export default LoginCompo

