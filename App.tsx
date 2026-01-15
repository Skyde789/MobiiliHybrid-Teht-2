import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, Modal, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [messageVisible, setMessageVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={messageVisible}
        onRequestClose={()=>setMessageVisible(false)}
      >
       <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <Text>Hello World!</Text>
              <Pressable
                style={styles.button}
                onPress={() => setMessageVisible(false)}>
                <Text>Hide Modal</Text>
              </Pressable>
            </View>
          </View>
      </Modal>
      <Pressable onPress={() => setMessageVisible(true)}>
        <Text style={styles.button}>Show message</Text>
      </Pressable>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: 'center',
  },
  modalView: {
    margin: 20,
    backgroundColor: '#f6faff',
    borderRadius: 10,
    width: 300,
    padding: 50,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 10,
    padding: 10,
    elevation: 2,
    margin:10,
    backgroundColor: '#65baff',
  },
});
