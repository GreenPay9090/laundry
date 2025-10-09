import Entypo from '@expo/vector-icons/Entypo';
import Feather from '@expo/vector-icons/Feather';
import Fontisto from '@expo/vector-icons/Fontisto';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React, { useState,useEffect } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import DateTimePicker from "@react-native-community/datetimepicker";
import { Dropdown } from 'react-native-element-dropdown';
import MapSection from './MapSectionCompo';


const sizeS = Dimensions.get('window')

export default function HomeCompo() {
  const [showLoactionpopup, setshowLoactionpopup] = useState(false)
  const [catgory, setcatgory] = useState(null)
  const [countItem, setcountItem] = useState(0)
  const [times, settimes] = useState(new Date())
  const [showdate, setshowdate] = useState(false)
  const [showtime, setshowtime] = useState(false)
  const [map, setmap] = useState(true)
  useEffect(() => {
    setshowLoactionpopup(!showLoactionpopup)
  }, [])

  let cate = [
    { id: 1, label: 'Iron', value: 'iron' },
    { id: 2, label: 'Wash', value: 'wash' }
  ]


  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <SafeAreaView className='flex-1 relative bg-light'>
        {map ? (
          <View>
            <View className='justify-between flex-row px-3 py-2 h items-center'>
              <View className='flex-row gap-3 items-center'>
                <Entypo name="location" size={28} color="blue" />
                <View>
                  <Text className='font-semibold'>B-45 Rani Garden Delhi - 31</Text>
                  <Text className='text-accent font-semibold underline'>Change Location</Text>
                </View>
              </View>
              <View className=''>
                <View className='p-3'>
                  <Fontisto name="bell" size={24} color="black" />
                </View>
                <View className='absolute right-0 top-1 bg-accent px-2 rounded-full'>
                  <Text className='font-semibold text-light'>5</Text>
                </View>
              </View>
            </View>

            {/* FetureCards */}
            <View className='flex-row flex-wrap w-full px-5 gap-4 my-5'>
              <View className='rounded-lg bg-white shadow-md h-[100px] w-[47.65%] p-4'>
                <View className='items-center justify-center w-full h-full'>
                  <MaterialCommunityIcons name="washing-machine" size={30} color="black" />
                  <Text className='text-center mt-2 font-semibold'>Washing Servcing Provide</Text>
                </View>
              </View>
              <View className='rounded-lg bg-white shadow-md h-[100px] w-[47.65%] p-4'>
                <View className='items-center justify-center w-full h-full'>
                  <MaterialIcons name="iron" size={40} color="black" />
                  <Text className='text-center mt-2 font-semibold'>Iron Servcing Provide</Text>
                </View>
              </View>
            </View>


            <View className='px-4 w-full'>
              {/* SliderImag */}

              <View style={{ marginTop: 10, borderRadius: 10, width: sizeS.width - 30, height: 200 }}>
                <ScrollView horizontal showsHorizontalScrollIndicator={true} pagingEnabled contentContainerStyle={{ height: 200 }}>
                  <Image
                    source={{
                      uri: "https://www.love2laundry.com/blog/wp-content/uploads/2024/08/shutterstock_2390564881.jpg",
                    }}
                    style={styles.image} resizeMode="cover" />
                  <Image
                    source={{
                      uri: "https://externlabs.com/blogs/wp-content/uploads/2022/01/laundry-app.png",
                    }}
                    style={styles.image} resizeMode="cover" />

                  <Image
                    source={{
                      uri: "https://www.teamforsure.com/blog/wp-content/uploads/2022/12/On-demand-laundry-service-app-%E2%80%93-Start-up-Guide-to-Explore.png",
                    }}
                    style={styles.image} resizeMode="cover" />
                </ScrollView>
              </View>

              {/* showpriceList */}
              <View className='flex-row items-center justify-between my-4 py-3 px-3 bg-accent rounded-sm'>
                <Text className='font-semibold text-light'>Price List</Text>
                <Feather name="chevron-right" size={24} color="white" />
              </View>

              <View>
                <View className='border border-gray-100 p-3 rounded-sm'>
                  <Dropdown
                    data={cate} labelField='label' valueField='value' value={catgory} onChange={item => { setcatgory(item.value) }}
                  />
                </View>

                <View className='flex-row justify-between items-center mt-5 border border-gray-100 p-3 rounded-md'>
                  <Text className='font-normal text-[15px]'>
                    Enter the Quantity
                  </Text>
                  <View className='flex-row items-center gap-3'>
                    <TouchableOpacity className='bg-accent p-2 rounded-full' onPress={() => setcountItem(countItem - 1)}><Entypo name="minus" size={16} color="white" /></TouchableOpacity>
                    <Text>{countItem}</Text>
                    <TouchableOpacity className='bg-accent p-2 rounded-full' onPress={() => setcountItem(countItem + 1)}><Entypo name="plus" size={16} color="white" /></TouchableOpacity>
                  </View>
                </View>
              </View>


              <View className='w-full mt-6 border border-gray-100 rounded-md p-3'>
                {showdate ? (
                  <DateTimePicker value={times} mode='date' />
                ) : (<></>)}
                <View className='flex-row items-center justify-between '>
                  <Text className='font-normal text-[15px]'>
                    Select a Delivery date
                  </Text>
                  <FontAwesome name="calendar" size={24} color="black" onPress={() => setshowdate(!showdate)} />
                </View>
              </View>

              <View className='w-full mt-6 border border-gray-100 rounded-md p-3'>
                {showtime ? (
                  <DateTimePicker value={times} mode='time' />
                ) : (<></>)}
                <View className='flex-row items-center justify-between '>
                  <Text className='font-normal text-[15px]'>
                    Select a Delivery date
                  </Text>
                  <Feather name="clock" size={24} color="black" onPress={() => setshowtime(!showtime)} />
                </View>
              </View>

            </View>

            {showLoactionpopup ? (
              <View className='absolute top-0 left-0 bottom-0 right-0 flex-1 z-20 bg-[rgba(0,0,0,0.2)]'>
                <View className='bg-white rounded-xl absolute left-[50%] top-[50%] transform translate-x-[-50%] translate-y-[-50%] w-[80%] px-2 pb-4'>

                  <View className='w-full h-[150px]'>
                    <Image source={require('../../assets/loactions.webp')} resizeMode='contain' className='w-full h-full' />
                  </View>
                  <Text className="text-xl font-bold text-center mb-4 text-gray-800">
                    Enable Location Services
                  </Text>
                  <View className='flex-row justify-around items-center'>
                    <TouchableOpacity className='bg-secondary px-3 py-2 rounded-lg'>
                      <Text className='text-light font-semibold'>Allow</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className='border border-secondary px-3 py-2 rounded-lg' onPress={() => setshowLoactionpopup(!showLoactionpopup)}>
                      <Text className='text-secondary font-semibold'>Not Allow</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ) : (
              <></>
            )}

            <View className='px-4 py-2'>
              <TouchableOpacity className='bg-accent w-full  rounded-lg' onPress={()=>setmap(!map)}>
                <Text className='text-center text-light py-3 text-lg font-semibold' >Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View className='h-full w-full'>
            <View className='my-3 px-3 py-2'>
              <MaterialCommunityIcons name="arrow-left" size={24} color="black" onPress={()=>setmap(!map)}/>
            </View>
            <View className='px-4'>
              <MapSection />
            </View>
          </View>

        )}

      </SafeAreaView>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  image: {
    width: sizeS.width - 30,
    height: 200,
    resizeMode: "cover",
    borderRadius: 5
  },
  SlectInput: {
    borderWidth: 1,
    backgroundColor: 'gray'
  }
});
