import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import RepeatUi from './common/repeatUi';


type RootStackParamList = {
  login: undefined;
  sign: undefined;
};

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export default function WelcomeCompo() {
  const navigation = useNavigation<NavProp>();

  function GoLoGin() {
    navigation.push('login');
  }

  function GoSign() {
    navigation.push('sign')
  }
  return (
    <>
      <SafeAreaView className='bg-primary flex-1'>
        <RepeatUi data={['WELCOME TO', 'PRESSWALA']} />
        <View className='bg-light flex-1 rounded-t-[40px] justify-evenly px-10'>
          <View>
            <TouchableOpacity className='border border-accent rounded-3xl' onPress={GoSign}>
              <Text className='text-xl font-semibold text-primary text-center py-3'>SIGN IN</Text>
            </TouchableOpacity>
            <TouchableOpacity className='bg-primary rounded-3xl mt-5' onPress={GoLoGin}>
              <Text className='text-xl font-semibold text-light text-center py-3'>SIGN UP</Text>
            </TouchableOpacity>
          </View>
          <View>
            <Text className='text-center text-lg text-gray-400 font-semibold'>Login with Social Media</Text>
            <View className='flex-row justify-center gap-4 mt-2'>
              <View className='bg-accent py-3 px-4 rounded-[50%]'>
                <FontAwesome name="instagram" size={24} color="white" />
              </View>
              <View className='bg-accent py-3 px-5 rounded-[50%]'>
                <FontAwesome name="facebook-f" size={24} color="white" />
              </View>
              <View className='bg-accent p-3 rounded-[50%]'>
                <FontAwesome6 name="x-twitter" size={24} color="white" />
              </View>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </>
  );
}
