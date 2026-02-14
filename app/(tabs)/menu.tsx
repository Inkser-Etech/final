import { View, Text, FlatList, TouchableOpacity,StyleSheet } from 'react-native';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage'
// เพิ่ม type snackTypeเพื่อไม่ให้ text แสดงerror
type snackType = {
    snackName: string,
    snackPrice: string
}

export default function Home() {
    const [allSnacks, setAllSnacks] = useState<snackType[]>([])
    // สร้าง allSnacks เพื่อเก็บ รายการขนมหลายชิ้น ค่าเริ่มต้นคือ Array ว่าง

    useEffect(() => {
        loadSnack()
    }, [allSnacks])
    // ใส่  allsnacks ใน[] เพื่อให้โหลดใหม่เมื่อมีการเปลี่ยนแปลงข้อมูล

    async function loadSnack() {
        const data = await AsyncStorage.getItem("snack")
        if (data != null)
            setAllSnacks(JSON.parse(data))
    }
    async function removeSnack(index: number) {
        const newSnacks = allSnacks.filter((_, i) => i !== index)
        //ดึงเอาตัวที่ไม่เราออกไปเหลือแค่อันที่ไม่ลบอยู่
        setAllSnacks(newSnacks)
        await AsyncStorage.setItem("snack", JSON.stringify(newSnacks))
       
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>🍿 รายการขนม</Text>
            {/* FlatList ใช้แสดงรายการข้อมูล */}


            <FlatList
                data={allSnacks}
                // i แทน index
                keyExtractor={(_, i) => i.toString()}
                  contentContainerStyle={{ paddingBottom: 20 }}
                // item แทนข้อมูลของallSnacks
                renderItem={({ item, index }) => (
                    <View style={styles.card}>


                        <View>
                            <Text style={styles.name}>ชื่อ : {item.snackName.toString()}</Text>
                            <Text style={styles.price}>ราคา : {item.snackPrice.toString()}</Text>
                        </View>


                        <TouchableOpacity   style={styles.deleteBtn} 
                         onPress={() => removeSnack(index)}>
                            <Text style={styles.deleteText}>ลบ</Text>
                        </TouchableOpacity>


                       
                    </View>
                )}
            />

     </View>

      )
}

        
 const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F7F7',
        padding: 15
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center'
    },
    card: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        elevation: 3
    },
    name: {
        fontSize: 18,
        fontWeight: '600'
    },
    price: {
        fontSize: 16,
        color: '#666',
        marginTop: 4
    },
    deleteBtn: {
        backgroundColor: '#FF5C5C',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 8
    },
    deleteText: {
        color: '#fff',
        fontWeight: 'bold'
    }
    

    
});