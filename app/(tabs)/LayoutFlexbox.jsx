import React from 'react';
import { View, ScrollView } from 'react-native';

const LayoutFlexbox = () => {
    return (

        <ScrollView>
            <View>

         // flexDirection
                <View style={{ flexDirection: 'row' }}>
                    <View style={{ width: 100, height: 100, backgroundColor: 'red' }} />
                    <View style={{ width: 100, height: 100, backgroundColor: 'blue' }} />
                    <View style={{ width: 100, height: 100, backgroundColor: 'green' }} />
                </View>

        // justifyContent
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <View style={{ width: 60, height: 60, backgroundColor: 'red' }} />
                    <View style={{ width: 60, height: 60, backgroundColor: 'blue' }} />
                    <View style={{ width: 60, height: 60, backgroundColor: 'green' }} />
                </View>

        //alignSelf
                <View style={{ flexDirection: 'row', alignSelf: 'center' }}>
                    <View style={{ width: 60, height: 60, backgroundColor: 'red' }} />
                    <View style={{ width: 60, height: 60, backgroundColor: 'blue' }} />
                    <View style={{ width: 60, height: 60, backgroundColor: 'green' }} />
                </View>

        //flexWrap
                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                    <View style={{ width: 60, height: 60, backgroundColor: 'red' }} />
                    <View style={{ width: 60, height: 60, backgroundColor: 'blue' }} />
                    <View style={{ width: 60, height: 60, backgroundColor: 'green' }} />
                </View>

        //flex
                <View style={{ flex: 1, backgroundColor: 'black' }}>
                    <View style={{ width: 60, height: 60, backgroundColor: 'red' }} />
                    <View style={{ width: 60, height: 60, backgroundColor: 'blue' }} />
                    <View style={{ width: 60, height: 60, backgroundColor: 'green' }} />
                </View>

            </View>
        </ScrollView>
    );
}
export default LayoutFlexbox;