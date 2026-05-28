import axios from "axios";
import React, { useEffect, useState } from "react";
import "./Form.css";

const BASE_URL = "http://localhost:3004";

function Form() {
    const [name, setName] = useState("");
    const [phone, setPhonenum] = useState("");
    const [source, setSource] = useState("Call");
    const [leads, setLeads] = useState([]);
    const [search,setSearch]=useState("");

    useEffect(() => {
        getLeads();        
    }, []);

  useEffect(() => {
  axios
    .get(`${BASE_URL}/searchUser`, {
      params: { search }
    })
    .then((res) => {
      console.log(res.data);
      setLeads(res.data);
    })
    .catch((err) => {
      console.log(err);
    });
}, [search]);

    function getLeads() {  
        axios.get(`${BASE_URL}/Userdata`)
            .then(res => setLeads(res.data))
            .catch(err => console.log(err));
    }

    function handleData(e) {
        e.preventDefault();
        if (name.trim() === "" || phone.trim() === "") {
            alert("Fill all details");
            return;
        }
        if (phone.length !== 10) {
            alert("Phone number must be 10 digits");
            return;
        }

        const userData = { name, phone, source, status: "Interested" };

        axios.post(`${BASE_URL}/Userdata`, userData)
            .then(() => {
                alert("Lead added!");
                setName("");
                setPhonenum("");
                setSource("Call");
                getLeads();  
            })
            .catch(err => {
                alert("Error occurred");
                console.log(err);
            });
    }

    function handleDelete(id) {
        axios.delete(`${BASE_URL}/deleteUser/${id}`)
            .then(res => {
                alert(res.data);
                getLeads();   
            })
            .catch(err => {
                alert("Error occurred at delete");
                console.log(err);
            });
    }

    function handleUpdateStatus(id, updatedStatus) {
        axios.put(`${BASE_URL}/updateStatus/${id}`, { status: updatedStatus })
            .then(res => {
                alert(res.data);
                getLeads();   
            })
            .catch(err => console.log(err));
    }

    return (
        <div className="form-container">
            <h3 className="form-subheading">Add New Lead</h3>

            <form onSubmit={handleData} className="lead-form">
                <input
                    type="text"
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                    value={name}
                    className="form-input"
                />
                <input
                    type="tel"
                    onChange={(e) => setPhonenum(e.target.value)}
                    placeholder="Phone number"
                    value={phone}
                    className="form-input"
                />
                <select
                    onChange={(e) => setSource(e.target.value)}
                    value={source}
                    className="form-input"
                >
                    <option>Call</option>
                    <option>WhatsApp</option>
                    <option>Field</option>
                </select>
                <button type="submit" className="submit-button">Submit</button>
                <input type="search" placeholder="Search name." onChange={(e)=>{setSearch(e.target.value)}} value={search}/>
            </form>

            <h3 className="form-subheading">Active Database Registry</h3>

            {leads.length === 0 ? (
                <p className="empty-message">No leads found in the system database yet.</p>
            ) : (
                <table className="leads-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Source</th>
                            <th>Status</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leads.map((lead) => (
                            <tr key={lead.id}>
                                <td>{lead.name}</td>
                                <td>{lead.source}</td>
                                <td>
                                    <select
                                        value={lead.status}
                                        onChange={(e) => handleUpdateStatus(lead.id, e.target.value)}
                                        className="table-dropdown"
                                    >
                                        <option>Interested</option>
                                        <option>Not Interested</option>
                                        <option>Converted</option>
                                    </select>
                                </td>
                                <td>
                                    <button
                                        onClick={() => handleDelete(lead.id)}
                                        className="delete-button"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default Form;