var tableNum = prompt ("Number to see Table"); 

console.log(tableNum , "x", 1, "=" , tableNum * 1)
console.log(tableNum , "x", 2, "=" , tableNum * 2)
console.log(tableNum , "x", 3, "=" , tableNum * 3)
console.log(tableNum , "x", 4, "=" , tableNum * 4)
console.log(tableNum , "x", 5, "=" , tableNum * 5)
console.log(tableNum , "x", 6, "=" , tableNum * 6)
console.log(tableNum , "x", 7, "=" , tableNum * 7)
console.log(tableNum , "x", 8, "=" , tableNum * 8)
console.log(tableNum , "x", 9, "=" , tableNum * 9)
console.log(tableNum , "x", 10,"=" ,tableNum * 10)



let favSnack = "slims"
let currentAge = 17;
let maximumAgeOfEatSlims = 50;
let perDayEatSlims = 2;

let restlife = maximumAgeOfEatSlims - currentAge;

console.log((restlife * 365) * perDayEatSlims)


let a = prompt("enter num")
let b = prompt("enter num")

console.log(--a + b - a--)


let sub1 = "Math"
let sub2 = "Urdu"
let sub3 = "Islamiyat"

let totalMarks = 100 *3;

let firstSubObtainMark = 95;
let secSubObtainMark = 95;
let thirdSubObtainMark = 95;

let totalObtainedMarks = firstSubObtainMark + secSubObtainMark + thirdSubObtainMark


let percentage = ( totalObtainedMarks / totalMarks) * 100



console.log( "Total Marks--> ",  totalMarks)

console.log("Total Obtained Marks-->", totalObtainedMarks)

console.log("Total Percentage", percentage + "%")


document.writeln(`
    <table border="2"  class="table-001" style="background-color: black; color: white;">
    <th >Subject</th>
    <th> Mark</th>
    <th>Obtained Mark</th>
    <th>Percentage</th>
    <tr>
        <td>Math </td>
        <td>100</td>
        <td>${firstSubObtainMark}</td>
    </tr>
    <tr>
        <td>Urdu</td>
        <td>100</td>
        <td>${secSubObtainMark}</td>
    </tr>
    <tr>
        <td>Islamiyat</td>
                <td>100</td>
        <td>${thirdSubObtainMark}</td>

    </tr>
    <tr>
        <td></td>
        <td>300</td>
        <td>${totalObtainedMarks}</td>
        <td>${percentage}%</td>
    </tr>
</table>
      `)

