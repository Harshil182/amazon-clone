// let msg = "  hello  ";
// msg.trim();            #hello

// let password = prompt("set your password");
// console.log(password.trim());
// let str = "random string";
// let newstr = str.toUpperCase();
// console.log("newstr");          #RANDOM STRING

let str = "apnacollege";
// str.indexOf("coding");               #2
// str.indexOf("j");                    #-1
// str.indexOf("o");                    #2
// str.slice(5);                        #coding
// str.slice(1,4);                      #love
// str.slice(-1);                       # 11-1 => 10 "g"

// replace and repeat method

// str.replace("love", "do");               #idocoding
// str.replace("o", "x");                   #ilxvecxding
// str.repeat(3);                           #ilovecodingilovecodingilovecoding

console.log(str.slice(4, 9), str.indexOf("na"), str.replace("apna", "our"));
console.log(str.slice(4).replace("l", "t"));
