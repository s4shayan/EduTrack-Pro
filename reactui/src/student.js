import React,{Component} from "react";

export class Student extends Component
{
    constructor(props){
        super(props);
        this.state={
            asc:true,
            students:[],
            id:"",
            firstname:"",
            Lastname:"",
            admissionDate:"",
            program:"",
            address:"",
            modalTitle:"",
            namefilter:"",
            studentsAll:[]
        }
    }

    sortStudents(prop,asc){
        var sortedData=this.state.studentsAll.sort(function(a,b){
            if(asc){
                return (a[prop]>b[prop]?1:-1)
            }
            else{
                return (b[prop]>a[prop]?1:-1)
            }
        })
        this.setState({students:sortedData,asc:(asc?false:true)})
    }

    filterfn()
    {
        var filtervalue=this.state.namefilter;
        var filteredData=this.state.studentsAll.filter(
            function(el)
            {
                return el.firstname.toString().toLowerCase().includes(
                    filtervalue.toString().trim().toLowerCase()

                ) ||
                el.Lastname.toString().toLowerCase().includes(
                    filtervalue.toString().trim().toLowerCase()
                    
                )
            }
        )
        this.setState({students:filteredData})
    }


    change_namefilter=(e)=>{
        this.state.namefilter=e.target.value;
        this.filterfn();
    }

    refreshList(){
        fetch('http://127.0.0.1:8000/student',{
            method:"GET"
        })
        .then(response=>response.json())
        .then(data=>{
            this.setState({students:data,studentsAll:data});
        });
    }

    componentDidMount(){
        this.refreshList();
    }

    addClick(){
        this.setState({
            id:0,
            firstname:"",
            Lastname:"",
            admissionDate:"",
            program:"",
            address:"",
            modalTitle:"Add a Student"

        })
    }

    editClick(stu){
        this.setState({
            id:stu.id,
            firstname:stu.firstname,
            Lastname:stu.Lastname,
            admissionDate:stu.admissionDate,
            program:stu.program,
            address:stu.address,
            modalTitle:"Edit Student"

        })
    }


    change_firtsname=(e)=>{
        this.setState({firstname:e.target.value})
    }

    change_Lastname=(e)=>{
        this.setState({Lastname:e.target.value})
    }

    change_admissionDate=(e)=>{
        this.setState({admissionDate:e.target.value})
    }

    change_program=(e)=>{
        this.setState({program:e.target.value})
    }

    change_address=(e)=>{
        this.setState({address:e.target.value})
    }

    addStudent(){
        fetch('http://127.0.0.1:8000/student',
            {
                method:'POST',
                headers:{
                    'Accept':'application/json',
                    'content-type':'application/json',

                },
                body:JSON.stringify(
                    [{
                        firstname:this.state.firstname,
                        Lastname:this.state.Lastname,
                        admissionDate:this.state.admissionDate,
                        program:this.state.program,
                        address:this.state.address

                    }]
                )
            })
            .then(res=>{
                if(!res.ok){
                    throw new Error('Error:'+res.statusText)
                }
                return res.json();
            })
            .then((result)=>{
                alert('Record Added Successfully');
                this.refreshList();
            })
            .catch((error)=>{
                alert(error.message)

            })
    }

    updateStudent(){
        fetch('http://127.0.0.1:8000/student',
            {
                method:'PUT',
                headers:{
                    'Accept':'application/json',
                    'content-type':'application/json',

                },
                body:JSON.stringify(
                    {
                        id:this.state.id,
                        firstname:this.state.firstname,
                        Lastname:this.state.Lastname,
                        admissionDate:this.state.admissionDate,
                        program:this.state.program,
                        address:this.state.address

                    }
                )
            })
            .then(res=>{
                if(!res.ok){
                    throw new Error('Error:'+res.statusText)
                }
                return res.json();
            })
            .then((result)=>{
                alert('Record Updated Successfully');
                this.refreshList();
            })
            .catch((error)=>{
                alert(error.message)

            })
    }

    deleteStudent(id){
        if(window.confirm('Are you sure you want to delete?'))
            {
            fetch('http://127.0.0.1:8000/student/delete/'+ id,
                {
                    method:'DELETE',
                    headers:{
                        'Accept':'application/json',
                        'content-type':'application/json',

                    }
                })
                .then(res=>{
                    if(!res.ok){
                        throw new Error('Error:'+res.statusText)
                    }
                    
                    alert('Record Deleted Successfully');
                    this.refreshList();
                })
                .catch((error)=>{
                    alert(error.message)

                })
            }
    }
    render()
    {
        const{
            asc,
            students,
            id,
            firstname,
            Lastname,
            admissionDate,
            program,
            address,
            modalTitle
        
        } = this.state;

        return(
            <div>
                <h3> Student Record</h3>
                <div>
                    <button type="button"
                    className="btn btn-primary m-2 float-end"
                    data-bs-toggle="modal"
                    data-bs-target="#studentModal"
                    onClick={()=>this.addClick()}>
                        Add Student
                        
                    </button>
                    <div className="ïnput-group-mb-1">
                        <span className="input-group-text mb-1">Search</span>
                        <input type="text"
                        className="form-control"
                        placeholder="Enter Student Name"
                        onChange={this.change_namefilter}/>
                    </div>
                </div>
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th onClick={()=>this.sortStudents("id",asc)}>id</th>
                            <th onClick={()=>this.sortStudents("firstname",asc)}>firstname</th>
                            <th onClick={()=>this.sortStudents("Lastname",asc)}>Lastname</th>
                            <th onClick={()=>this.sortStudents("admissionDate",asc)}>admissionDate</th>
                            <th onClick={()=>this.sortStudents("program",asc)}>program</th>
                            <th onClick={()=>this.sortStudents("address",asc)}>address</th>
                            <th>Options</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map(stu=>
                            <tr key={stu.id}>
                                <td>{stu.id}</td>
                                <td>{stu.firstname}</td>
                                <td>{stu.Lastname}</td>
                                <td>{stu.admissionDate}</td>
                                <td>{stu.program}</td>
                                <td>{stu.address}</td>
                                <td>
                                    <button type="button" className="btn btn-primary m-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#studentModal"     
                                    onClick={()=>this.editClick(stu)}
                                    >
                                        Edit
                                    </button>
                                    <button type="button" className="btn btn-primary m-1"     
                                    onClick={()=>this.deleteStudent(stu.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
                <div className="modal fade"
                id="studentModal"
                aria-hidden="true">
                    <div className="modal-dialog modal-lg modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h4 className="modal-title">modalTitle</h4>
                                <button className="btn-close"
                                type="button"
                                aria-label="Close"
                                data-bs-dismiss="modal"></button>
                            </div>
                            <div className="modal-body">
                                <div className="d-flex flex-row bd-hightlight mb-3">
                                    <div className="p-2 w-3 bd-highlight">
                                        <div className="input-group mb-2">
                                            <span className="input-group-text">
                                                first name
                                            </span>
                                            <input type="text"
                                            className="form-control"
                                            value={firstname}
                                            onChange={this.change_firtsname}/>
                                        </div>
                                        <div className="input-group mb-2">
                                            <span className="input-group-text">
                                                Last name                                         
                                                   </span>
                                            <input type="text"
                                            className="form-control"
                                            value={Lastname}
                                            onChange={this.change_Lastname}/>
                                        </div>
                                        <div className="input-group mb-2">
                                            <span className="input-group-text">
                                                admission Date
                                            </span>
                                            <input type="date"
                                            className="form-control"
                                            value={admissionDate}
                                            onChange={this.change_admissionDate}/>
                                        </div>
                                        <div className="input-group mb-2">
                                            <span className="input-group-text">
                                                Program
                                            </span>
                                            <input type="text"
                                            className="form-control"
                                            value={program}
                                            onChange={this.change_program}/>
                                        </div>
                                        <div className="input-group mb-2">
                                            <span className="input-group-text">
                                                Address
                                            </span>
                                            <input type="text"
                                            className="form-control"
                                            value={address}
                                            onChange={this.change_address}/>
                                        </div>


                                    </div>
                                </div>
                                {(id==0)?
                                <button type="button"
                                className="btn btn-primary float-start"
                                data-bs-dismiss="modal"
                                onClick={()=>this.addStudent()}>
                                    Create student
                                </button>
                                :null}

                                {(id!=0)?
                                <button type="button"
                                className="btn btn-primary float-start"
                                data-bs-dismiss="modal"
                                onClick={()=>this.updateStudent()}>
                                    Update student
                                </button>
                                :null}

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )

    }
}

