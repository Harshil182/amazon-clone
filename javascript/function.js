function printname() {
  console.log("harshil prajapati ");
}

printname();
function adult() {
  //   let age = prompt("enter your your age ");
  let age = 13;
  if (age < 18) {
    console.log("you are child");
  } else {
    console.log("you are adult");
  }
}
adult();
// creat a function that print a poem

function poem() {
  console.log(` आओ फिर से दिया जलाएँ
    भरी दुपहरी में अंधियारा
    सूरज परछाई से हारा
    अंतरतम का नेह निचोड़ें-
    बुझी हुई बाती सुलगाएँ।
    आओ फिर से दिया जलाएँ
    हम पड़ाव को समझे मंज़िल
    लक्ष्य हुआ आंखों से ओझल
    वतर्मान के मोहजाल में-
    आने वाला कल न भुलाएँ।
    आओ फिर से दिया जलाएँ।`);
}

poem();

// create a function to roll dice and always display the value of the dice

function dice() {
  let roll = Math.floor(Math.random() * 6) + 1;
  console.log(roll);
}
dice();
