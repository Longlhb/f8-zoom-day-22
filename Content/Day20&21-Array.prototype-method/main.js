// Array
const colors = ["Red", "Green", "Blue"]; // new Array()

const color2 = ["Orange", "Yellow", "Pink"]; // new Array()

// Array.prototype
console.log(colors.__proto__ === Array.prototype); // true
// -> Vì students là một mảng, nên prototype của nó sẽ tham chiếu đến Array.prototype
// Các phương thức trong Array.prototype sẽ được kế thừa bởi mảng colors

// Phương thức at() -> truy cập phần tử của mảng theo index
console.log(colors.at(1)); // Green
console.log(colors.at(-1)); // Blue

// Phương thức concat() -> nối 2 mảng
const newColors = colors.concat(color2);
console.log(newColors); // ["Red", "Green", "Blue", "Orange", "Yellow", "Pink"]

// Phương thức slice() -> cắt 1 phần tử của mảng
const slicedColors = newColors.slice(1, 4);
console.log(slicedColors); // ["Green", "Blue", "Orange"]

// Phương thức push() -> thêm phần tử vào cuối mảng
colors.push("Purple");
console.log(colors); // ["Red", "Green", "Blue", "Purple"]

// Phương thức pop() -> xóa phần tử cuối mảng
const poppedColor = colors.pop();
console.log(poppedColor); // Purple
console.log(colors); // ["Red", "Green", "Blue"]

// Phương thức unshift() -> thêm phần tử vào đầu mảng
colors.unshift("Black");
console.log(colors); // ["Black", "Red", "Green", "Blue"]

// Phương thức shift() -> xóa phần tử đầu mảng
const shiftedColor = colors.shift();
console.log(shiftedColor); // Black
console.log(colors); // ["Red", "Green", "Blue"]

// Phương thức splice() -> thêm hoặc xóa phần tử trong mảng
// Thêm phần tử vào mảng
colors.splice(1, 0, "White", "Gray");
console.log(colors); // ["Red", "White", "Gray", "Green", "Blue"]

// Xóa phần tử trong mảng
colors.splice(1, 2);
console.log(colors); // ["Red", "Blue"]

// Phương thức indexOf() -> tìm kiếm phần tử trong mảng
const index = colors.indexOf("Blue");
console.log(index); // 2

Array.prototype.indexOf2 = function (value) {
    for (let i = 0; i < this.length; i++) {
        if (this[i] === value) {
            return i;
        }
    }
    return -1;
};

console.log(colors.indexOf2("abc")); // -1

// Phương thức includes() -> kiểm tra phần tử có tồn tại trong mảng hay không
const isExist = colors.includes("Red");
console.log(isExist); // true

// Viết lại hàm includes2() tương tự includes()

function isNaN2(value) {
    return typeof value === "number" && isNaN(value);
}

Array.prototype.includes2 = function (value) {
    for (let item of this) {
        if (item === value || (isNaN2(item) && isNaN2(value))) {
            return true;
        }
    }
    return false;
};

console.log(colors.includes2("Red")); // true
console.log(colors.includes2(NaN)); // true
console.log(colors.includes2("abc")); // false

// Phương thức forEach() -> lặp qua từng phần tử của mảng
colors.forEach(function (color, index, originalArray) {
    console.log(color, index, originalArray);
});

//Viết lại phương thức forEach2() tương tự forEach()
Array.prototype.forEach2 = function (func, thisArg) {
    for (let i = 0; i < this.length; i++) {
        func.call(thisArg, this[i], i, this);
    }
};

colors.forEach2(function (color, index, originalArray) {
    console.log(color, index, originalArray);
}, colors);

// Phương thức map() -> tạo mảng mới với phần tử được ánh xạ từ mảng cũ
const newColors2 = colors.map(function (color) {
    return color.toUpperCase();
});
console.log(newColors2); // ["RED", "GREEN", "BLUE"]

const numbers = [1, 2, 3, 4, 5];

const result = numbers.map(function (num) {
    return { Original: num, Double: num * 2 };
});
console.log(result); // ["Original: 1, Double: 2", "Original: 2, Double: 4", "Original: 3, Double: 6", "Original: 4, Double: 8", "Original: 5, Double: 10"]

const result2 = numbers.map(function (num) {
    return [num, num * 3];
});

console.log(result2);

const result3 = numbers.map(function (number) {
    let str = "";
    let char = "A";
    for (let i = 0; i < number; i++) {
        str += char;
    }
    return str;
});

console.log(result3); // ["A", "AA", "AAA", "AAAA", "AAAAA"]

// Viết lại phương thức map2() tương tự map()
Array.prototype.map2 = function (func, thisArg) {
    let length = this.length;
    const result = new Array(length);
    for (let i = 0; i < length; i++) {
        if (i in this) {
            result[i] = func.call(thisArg, this[i], i, this);
        }
    }
    return result;
};

const result4 = numbers.map2(function (num) {
    return [num, num * 3];
});

console.log(result4);

const user = [
    {
        name: "John",
        age: 30,
    },
    {
        name: "Alice",
        age: 25,
    },
    {
        name: "Bob",
        age: 35,
    },
];

const html = user
    .map((user) => {
        return `<li>Name: ${user.name}, Age: ${user.age}</li>`;
    })
    .join("\n");

console.log(`<ul>${html}</ul>`); // "<li>Name: John, Age: 30</li><li>Name: Alice, Age: 25</li><li>Name: Bob, Age: 35</li>"

// phương thức reduce() -> tính toán giá trị từ mảng
const sum = numbers.reduce(function (total, currentValue) {
    return total + currentValue;
}, 0);

console.log(sum); // 15

const input = [
    ["name", "Nguyen Van A"],
    ["age", 30],
    ["age1", 30],
    ["age2", 30],
];

const output = input.reduce(function (accumulator, currentValue) {
    const res = `${currentValue[0]} = ${currentValue[1]}`;
    if (!accumulator) {
        return res;
    }
    return `${accumulator}; ${res}`;
}, "");

console.log(output); // "name = Nguyen Van A; age = 30"

const resultReduce = input.reduce(function (accumulator, currentValue) {
    accumulator[currentValue[0]] = currentValue[1];
    return accumulator;
}, {});

console.log(resultReduce); // { name: "Nguyen Van A", age: 30 }

const resultReduce2 = {};

for (let i = 0; i < input.length; i++) {
    resultReduce2[input[i][0]] = input[i][1];
}

console.log(resultReduce2); // { name: "Nguyen Van A", age: 30 }

const resultReduce3 = input.reduce(function (accumulator, currentValue, index) {
    accumulator += `${currentValue[0]} = ${currentValue[1]}` + (index < input.length - 1 ? ";" : "");
    return accumulator;
}, "");

console.log(resultReduce3); // "name = Nguyen Van A; age = 30"

//phương thưc find()
const found = numbers.find(function (num) {
    return num > 3;
});
console.log(found); // 4

// phương thức filter()
const filtered = numbers.filter(function (num) {
    return num > 3;
});
console.log(filtered); // [4, 5]

//phương thức every() -> kiểm tra tất cả phần tử có thỏa mãn điều kiện hay không
const isAllEven = numbers.every(function (num) {
    return num % 2 === 0;
});
console.log(isAllEven); // false    

//phương thức some() -> kiểm tra ít nhất 1 phần tử có thỏa mãn điều kiện hay không
const isSomeEven = numbers.some(function (num) {
    return num % 2 === 0;
});
console.log(isSomeEven); // true

//phương thức sort() -> sắp xếp mảng
const sortedNumbers = numbers.sort(function (a, b) {
    return a - b;
});
console.log(sortedNumbers); // [1, 2, 3, 4, 5]