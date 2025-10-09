import { StyleSheet, Text, View, ScrollView, Image, Dimensions } from 'react-native'
import React from 'react'
const sizeS = Dimensions.get('window')
const CardCompo = () => {
    let SliderImag = [
        {
            url: 'https://www.love2laundry.com/blog/wp-content/uploads/2024/08/shutterstock_2390564881.jpg',
            id: 1
        }, {
            url: 'https://externlabs.com/blogs/wp-content/uploads/2022/01/laundry-app.png',
            id: 2
        }, {
            url: 'https://www.teamforsure.com/blog/wp-content/uploads/2022/12/On-demand-laundry-service-app-%E2%80%93-Start-up-Guide-to-Explore.png',
            id: 3
        }

    ];

    return (
        <View style={{ marginTop: 10, borderRadius: 10, width: sizeS.width - 30, height: 200 }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={true} pagingEnabled contentContainerStyle={{ height: 200 }}>
                {SliderImag.map((data, index) => {
                    return (
                        <Image key={index}
                            source={{ uri: data.url }}
                            style={styles.image} resizeMode="cover" />
                    )
                })}
            </ScrollView>
        </View>
    )
}

export default CardCompo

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