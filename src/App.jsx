import './App.css'

function App() {
  return (
    <div className="app">
      <h1 className="title">Time Table</h1>

      <table className="timetable">
        <thead>
          <tr>
            <th>Days</th>
            <th>1</th>
            <th>2</th>
            <th>3</th>
            <th>4</th>
            <th>5</th>
            <th>6</th>
          </tr>
        </thead>

        <tbody>
          {[
            ["Mon","25EC2101E-L","25EC2101E-L","25EC2101E-L","25EC2101E-L","25CS1201E-S","25CS1201E-S"],
            ["Tue","25EC2101E-L","25EC2101E-L","25EC2101E-L","25EC2101E-L","25CS1201E-S","25CS1201E-S"],
            ["Wed","25SC1204E-L","25SC1204E-L","25EC2101E-S","25EC2101E-S","25UC1204E-P","25UC1204E-P"],
            ["Thu","25SC1204E-L","25SC1204E-L","25EC2101E-S","25EC2101E-S","25UC1204E-P","25UC1204E-P"],
            ["Fri","25MT1205E-P","25MT1205E-P","25CS1201E-P","25CS1201E-P","25SC1204E-S","25SC1204E-S"],
            ["Sat","25MT1205E-P","25MT1205E-P","25CS1201E-P","25CS1201E-P","25SC1204E-S","25SC1204E-S"]
          ].map((row, index) => (
            <tr key={index}>
              {row.map((cell, i) => (
                i === 0 
                  ? <th key={i}>{cell}</th> 
                  : <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <footer className="footer">
        © Umrikar Sushil Amit – 2500030941
      </footer>
    </div>
  )
}

export default App
