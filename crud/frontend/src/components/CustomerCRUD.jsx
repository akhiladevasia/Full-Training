// INSTALL AXIOS: npm install axios

import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';

function CustomerCRUD() {

  // ============================
  // STATE
  // ============================

  const [accounts, setAccounts] = useState([]);
  const [name, setName] = useState('');
  const [balance, setBalance] = useState(0);
  const [location, setLocation] = useState('');
  const [prodordered, setProdordered] = useState('');
  const [amountpaid, setAmountpaid] = useState('');
  const [editId, setEditId] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  // Number of accounts per page
  const accountsPerPage = 5;

  // Backend API
  const API = 'http://localhost:5000/accounts';


  // ============================
  // READ - GET ACCOUNTS
  // ============================

  const fetchAccounts = () => {

    axios.get(API)
      .then((response) => {

        // Axios automatically converts JSON response
        // into JavaScript object/array

        setAccounts(response.data);

      })
      .catch((error) => {

        console.error('Error fetching accounts:', error);

      });

  };


  // ============================
  // COMPONENT LOAD
  // ============================

  useEffect(() => {

    fetchAccounts();

  }, []);


  // ============================
  // CREATE / UPDATE
  // ============================

  
const handleSubmit = async (e) => {
  e.preventDefault();

  const payload = {
    name,
    balance: Number(balance) || 0,
    location,
    prodordered,
    amountpaid: Number(amountpaid)
  };

  console.log("Sending data:", payload);

  try {
    if (editId) {
      const response = await axios.put(
        `${API}/${editId}`,
        payload
      );

      console.log("Updated:", response.data);
      setEditId(null);

    } else {
      const response = await axios.post(
        API,
        payload
      );

      console.log("Account created:", response.data);

      setCurrentPage(1);
    }

    resetForm();
    fetchAccounts();

  } catch (error) {
    console.error("API Error:", error.response?.data || error.message);
    alert("Unable to save account. Check backend server.");
  }
};


  // ============================
  // DELETE
  // ============================

  const handleDelete = (id) => {

    axios.delete(
      API + '/' + id
    )
      .then((response) => {

        console.log('Account deleted:', response.data);

        fetchAccounts();

        // Go to first page
        setCurrentPage(1);

      })
      .catch((error) => {

        console.error('Delete error:', error);

      });

  };


  // ============================
  // EDIT
  // ============================

  const handleEdit = (account) => {

    setEditId(account.id);

    setName(account.name);

    
    setLocation(account.location);
    setAmountpaid(account.amountpaid);
    setProdordered(account.prodordered);

  };


  // ============================
  // RESET FORM
  // ============================

  const resetForm = () => {

    setName('');

    setEditId(null);
    setLocation('');
    setAmountpaid('');
    setProdordered('');

  };


  // =================================================
  // PAGINATION
  // =================================================

  const totalPages = Math.ceil(
    accounts.length / accountsPerPage
  );


  // =================================================
  // useMemo
  // =================================================

  /*
    useMemo remembers the calculated result.

    It recalculates currentAccounts when:

    1. accounts changes
    2. currentPage changes
  */

  const currentAccounts = useMemo(() => {

    console.log('Calculating current page accounts...');

    const startIndex =
      (currentPage - 1) * accountsPerPage;

    const endIndex =
      startIndex + accountsPerPage;

    return accounts.slice(
      startIndex,
      endIndex
    );

  }, [accounts, currentPage]);


  // ============================
  // NEXT PAGE
  // ============================

  const nextPage = () => {

    if (currentPage < totalPages) {

      setCurrentPage(currentPage + 1);

    }

  };


  // ============================
  // PREVIOUS PAGE
  // ============================

  const previousPage = () => {

    if (currentPage > 1) {

      setCurrentPage(currentPage - 1);

    }

  };


  // ============================
  // JSX
  // ============================

  return (

    <div
      style={{
        padding: '20px',
        maxWidth: '900px',
        margin: 'auto'
      }}
    >

      <h2>
        Bank Accounts
      </h2>


      {/* ==========================
          FORM
          ========================== */}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Customer Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          required
        />


        {/* <input
          type="number"
          placeholder="Balance"
          value={balance}
          onChange={(e) =>
            setBalance(e.target.value)
          }
          required
        /> */}
        <input
          type="text"
          placeholder="Location Name"
          value={location}
          onChange={(e) =>
            setLocation(e.target.value)
          }
          required
        />
        <input
          type="text"
          placeholder="Product Ordered Name"
          value={prodordered}
          onChange={(e) =>
            setProdordered(e.target.value)
          }
          required
        />
        <input
          type="Number"
          placeholder="Amount Paid"
          value={amountpaid}
          onChange={(e) =>
            setAmountpaid(e.target.value)
          }
          required
        />


        <button type="submit">

          {editId ? 'Update' : 'Add'} 

        </button>


        {/* Cancel editing */}

        {editId && (

          <button
            type="button"
            onClick={resetForm}
          >
            Cancel
          </button>

        )}

      </form>


      {/* ==========================
          TABLE
          ========================== */}

      <table
        border="1"
        cellPadding="10"
        style={{
          marginTop: '20px',
          width: '100%',
          textAlign: 'center',
          borderCollapse: 'collapse'
        }}
      >

        <thead>

          <tr>

            <th>ID</th>

            <th>Customer Name</th>

            <th>Location</th>

            <th>Product Ordered</th>

            <th>Amount Paid</th>

          </tr>

        </thead>


        <tbody>

          {currentAccounts.length > 0 ? (

            currentAccounts.map((account) => (

              <tr key={account.id}>

                <td>
                  {account.id}
                </td>

                <td>
                  {account.name}
                </td>

                <td>
                  {account.location}
                </td>
                <td>
                  {account.prodordered}
                </td>
                <td>
                  {account.amountpaid}
                </td>

                <td>

                  <button
                    onClick={() =>
                      handleEdit(account)
                    }
                  >
                    Edit
                  </button>


                  <button
                    onClick={() =>
                      handleDelete(account.id)
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

          ) : (

            <tr>

              <td colSpan="6">
                No accounts found
              </td>

            </tr>

          )}

        </tbody>

      </table>


      {/* ==========================
          PAGINATION
          ========================== */}

      <div
        style={{
          marginTop: '20px',
          textAlign: 'center'
        }}
      >

        <button
          onClick={previousPage}
          disabled={currentPage === 1}
        >
          Previous
        </button>


        <span
          style={{
            margin: '0 20px',
            fontWeight: 'bold'
          }}
        >

          Page {currentPage} of {totalPages}

        </span>


        <button
          onClick={nextPage}
          disabled={
            currentPage === totalPages ||
            totalPages === 0
          }
        >
          Next
        </button>

      </div>


      {/* ==========================
          TOTAL ACCOUNTS
          ========================== */}

      <p
        style={{
          textAlign: 'center',
          marginTop: '10px'
        }}
      >

        Total Accounts: {accounts.length}

      </p>

    </div>

  );

}


export default CustomerCRUD;



