import { useState, useEffect } from "react";
const LandingPage = () => {
  const [employeeData, setEmployeeData] = useState([]);
  const [start, setStart] = useState(0);

  const [count, setCount] = useState(1);

  const getPrev = () => {
    if (start !== 0) {
      setStart((prev) => prev - 10);

      setCount((prev) => prev - 1);
    }
  };
  const getNext = () => {
    if (start + 10 < employeeData.length) {
      setStart((prev) => prev + 10);

      setCount((prev) => prev + 1);
    }
  };
  useEffect(() => {
    const getAPIData = async () => {
      try {
        const employeeInfoRes = await fetch(
          "https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json"
        );
        const employeeInfoData = await employeeInfoRes.json();
        setEmployeeData(employeeInfoData);
      } catch (err) {
        alert("failed to fetch data");
        console.log(err);
      }
    };
    getAPIData();
  }, [start]);
  return (
    <div className="employeeData-container">
      <table className="employeeData-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {employeeData
            .slice(start, start + 10)
            .map(({ id, name, email, role }, index) => (
              <tr key={index}>
                <td>{id}</td>
                <td>{name}</td>
                <td>{email}</td>
                <td>{role}</td>
              </tr>
            ))}
        </tbody>
      </table>
      <div className="pagination-buttons">
        <button
          className="btn btn-success"
          type="button"
          disabled={count === 1}
          onClick={() => {
            getPrev();
          }}
        >
          Previous
        </button>
        <button className="btn btn-success" type="button">
          {count}
        </button>
        <button
          className="btn btn-success"
          type="button"
          disabled={count === 5}
          onClick={() => {
            getNext();
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
