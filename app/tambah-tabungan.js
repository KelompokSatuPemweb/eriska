import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function TambahTabungan() {

  const [nominal, setNominal] = useState("");
  const [tabungan, setTabungan] = useState(0);

  const tambahTabungan = () => {
    const jumlah = parseInt(nominal);

    if (!jumlah) return;

    setTabungan(tabungan + jumlah);
    setNominal("");
  };

  return (
    <View style={styles.container}>

      <Text style={styles.judul}>Tambah Tabungan</Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan Nominal"
        value={nominal}
        onChangeText={setNominal}
        keyboardType="numeric"
      />

      <Button
        title="Simpan Tabungan"
        onPress={tambahTabungan}
      />

      <Text style={styles.total}>
        Total Tabungan: Rp {tabungan}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:20,
    justifyContent:"center"
  },

  judul:{
    fontSize:22,
    fontWeight:"bold",
    marginBottom:20
  },

  input:{
    borderWidth:1,
    padding:10,
    marginBottom:20,
    borderRadius:5
  },

  total:{
    marginTop:20,
    fontSize:18,
    fontWeight:"bold"
  }

});