import Feather from '@expo/vector-icons/Feather';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Octicons from '@expo/vector-icons/Octicons';
import React, { useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import RepeatUi from './common/repeatUi';


export default function SignCompo() {
  const [passwordEye, setpasswordEye] = useState(true)
  const [conpasswoedeye, setconpasswoedeye] = useState(true)
  return (
    <>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className='flex-1'>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <SafeAreaView className='flex-1'>
            <RepeatUi data={['Sign', 'PRESSWALA']} />
            <View className='bg-white flex-1 rounded-t-[40px]'>
              <View className='flex-1 px-10 mt-8 justify-center'>

                <View className='flex-row items-center gap-3 border-b border-accent py-1 w-full'>
                  <MaterialCommunityIcons name="email-multiple" size={22} color="black" />
                  <TextInput placeholder='Enter email-id' className='w-[89%]' />
                </View>
                <View className='flex-row items-center gap-3 border-b border-accent py-1 w-full mt-2'>
                  <Feather name="phone-call" size={22} color="black" />
                  <TextInput placeholder='Enter phone number' className='w-[89%]' />
                </View>
                <TouchableOpacity className='mt-5 bg-primary py-4 rounded-xl'>
                  <Text className='text-center text-light font-semibold text-xl'>Submit</Text>
                </TouchableOpacity>
                <View className='w-full items-end mt-3'>
                  <Text className='font-semibold  text-gray-500'>Don't have account? <Text className='font-semibold color-secondary'>Sign Up</Text></Text>
                </View>
              </View>

            </View>
          </SafeAreaView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </>
  )
}
