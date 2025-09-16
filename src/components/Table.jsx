// visa en tabell med dynamic columns och rows 
// Props: columns: array av column-namn och data: array med objekt med datan för rows.

const Table = ({columns, data}) => {
  return (
    // HTMLelementet table 
    <table>
        {/* tabellens header  */}
        <thead>
            {/* table row inuti loopa igenom column-namn-arrayn och rendera ut en table header för varje*/}
            {columns.map((column, index) => (
                <th key={index}>
                    {/* visa namnet */}
                    {column}
                </th>
            ))}
        </thead>

  {/* Tabellens body */}
      <tbody>
        {/* Loopar igenom alla rader i data-arrayen */}
        {data.map((row, rowIndex) => (
          <tr key={rowIndex}> {/* Unikt key för varje rad */}
            {/* Loopar igenom kolumnerna för att visa rätt värde för varje cell */}
            {columns.map((col, colIndex) => (
              <td
                key={colIndex} // Unikt key för varje cell
                style={{ border: "1px solid black", padding: "8px" }}
              >
                {row[col]} {/* Hämtar värdet från row objektet baserat på kolumnnamn. Inte dot notation för vi vet inte propertyns namn i förväg pga. dynamisk egenskap */}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default Table