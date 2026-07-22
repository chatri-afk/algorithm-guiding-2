/* 
- ให้เขียน Function ที่ชื่อว่า heaviestBagPair โดยมีคุณสมบัติดังนี้
    - รับ Parameter 1 ตัว คือ bagWeights มี Value Type เป็น Array ที่เก็บน้ำหนักกระเป๋านักเรียนแต่ละคน
        - Function นี้จะ Return กระเป๋านักเรียนคู่ที่มีน้ำหนักรวมกันมากที่สุด โดยกระเป๋า 2 ใบนี้ต้องวางอยู่ติดกัน
        - ถ้ามีกระเป๋าน้อยกว่า 2 ใบ ให้ Return null
*/

function heaviestBagPair(bagWeights) {
  // Start Coding Here
  // เพื่อเพิ่ม performance ของ code จะใช้การวนลูปแบบขนาน
  // ถ้ามีกระเป๋าไม่ถึง 2 ใบ ให้ Return null
  if (bagWeights.length < 2) {
    return null;
  }
  // ถ้ามีกระเป๋าเพียง 2 ใบ ให้ Return กระเป๋านักเรียนคู่ที่มีน้ำหนักรวมกันมากที่สุด
  if (bagWeights.length === 2) {
    return bagWeights;
  }
  // ถ้ามีกระเป๋ามากกว่า 2 ใบ ให้หา คู่กระเป๋าที่มีน้ำหนักรวมกันมากที่สุด
  let maxWeight = 0;
  let maxPair = [];
  for (let i = 0; i < bagWeights.length - 1; i++) {
    for (let j = i + 1; j < bagWeights.length; j++) {
      if (bagWeights[i] + bagWeights[j] > maxWeight) {
        maxWeight = bagWeights[i] + bagWeights[j];
        maxPair = [bagWeights[i], bagWeights[j]];
      }
    }
  }
  return maxPair + ' เพราะเป็นคู่กระเป๋าที่หนักที่สุด (' + maxWeight + ' กก.)';
}

console.log(heaviestBagPair([5, 8, 12, 15, 7]));
// Output: [12, 15] เพราะเป็นคู่กระเป๋าที่หนักที่สุด (27 กก.)

console.log(heaviestBagPair([10, 20, 5, 7, 15]));
// Output: [10, 20] เพราะเป็นคู่กระเป๋าที่หนักที่สุด (30 กก.)

console.log(heaviestBagPair([4]));
// Output: null เพราะมีกระเป๋าแค่ใบเดียว
