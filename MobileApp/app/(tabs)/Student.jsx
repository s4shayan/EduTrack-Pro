import { useEffect, useState } from "react";
import { FlatList, Text, View, StyleSheet, TextInput,Button} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Student=()=>{
    const [students,setStudents]=useState([]);
    const [asc, setAsc]=useState(true);
    const [nameFilter,setNamefilter]=useState("");
    const [studentsall,setStudentall]=useState([]);

    
    const refreshList=()=>{
        fetch('http://192.168.18.80:8000/student',{
          method:'GET'
        })
        .then(response=>response.json())
        .then(data=>{
          setStudents(data)
          setStudentall(data);
        })
        .catch(error=> console.error("Error fetching data",error));
    };
    useEffect(()=>{
      refreshList();
    },[])


    const sortStudents=(prop)=>{
      const sortedData=[...students].sort((a,b)=>{
        if(asc){
          return a[prop]>b[prop]?1:-1;
        }
        else{
          return b[prop]>a[prop]?1:-1;
        }
      });
      
    setStudents(sortedData);
    setAsc(!asc);
    }


    const filterstudent=()=>{
      const filteredData=studentsall.filter(
        (ele)=>
            ele.firstname.toString().toLowerCase().includes(nameFilter.trim().toLowerCase()) ||
            ele.Lastname.toString().toLowerCase().includes(nameFilter.trim().toLowerCase())
      )   
      setStudents(filteredData);

    }

    const clearfilter=()=>{
      setNamefilter("");
      setStudents(studentsall);
    }

    const renderItem=({item})=>(
        <View style={styles.row}>
          <Text style={styles.cell}> {item.id} </Text>
          <Text style={styles.cell}> {item.firstname} </Text>
          <Text style={styles.cell}> {item.Lastname} </Text>
          <Text style={styles.cell}> {item.admissionDate} </Text>
          <Text style={styles.cell}> {item.program} </Text>
          <Text style={styles.cell}> {item.address} </Text>
        </View>
    );

    return(
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>Student Records</Text>
        <View style={styles.headerRow}>
              <TextInput
              style={styles.cell}
              placeholder="search by Name"
              value={nameFilter}
              onChangeText={(text)=>setNamefilter(text)}
              />
              <Button title="Filter" onPress={filterstudent}/>
              <Button title="Clear" onPress={clearfilter}/>

          </View>
        <FlatList
        data={students}
        keyExtractor={(item)=>item.id.toString()}
        renderItem={renderItem}
        ListHeaderComponent={()=>(
          <View style={styles.headerRow}>
            <Text onPress={()=>sortStudents('id')} style={styles.headercell}>Id</Text>
            <Text onPress={()=>sortStudents('firstname')}style={styles.headercell}>First Name</Text>
            <Text onPress={()=>sortStudents('Lastname')}style={styles.headercell}>Last Name</Text>
            <Text onPress={()=>sortStudents('admissionDate')}style={styles.headercell}>Admission Date</Text>
            <Text onPress={()=>sortStudents('program')}style={styles.headercell}>Program</Text>
            <Text onPress={()=>sortStudents('address')}style={styles.headercell}>Address</Text>
          </View>
        )}


        />
        
      </SafeAreaView>
    );

}

const styles=StyleSheet.create({
  container:{
    flex:1,
    padding:16,
  },
  header:{
    fontSize:24,
    fontWeight:'bold',
    textAlign:'center',
    marginbottom:20,
  },
  headerRow:{
    flexDirection:'row',
    borderBottomWidth:1,
    paddingBottom:10
  },
  headercell:{
    flex:1,
    fontWeight:'bold'
  },
  row:{
    flexDirection:'row',
    borderBottomWidth:0.5,
    padding:5,
  },
  cell:{
    flex:1,
  },  

})
export default Student;