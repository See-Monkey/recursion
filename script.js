function fibs(num) {
    let array = []
    for (let i = 1; i <= num; i++) {
        if (i == 1) {
            array.push(0);
        } else if (i == 2) {
            array.push(1);
        } else {
            array.push(array[i-2] + array[i-3]);
        }
    }
    return array;
}

function fibsRec(num, array = []) {
    console.log("This was printed recursively");
    if (num == 1) {
        return[0];
    } else if (num == 2) {
        return[0, 1];
    } else {
        array = fibsRec(num-1);
        array.push(array[array.length - 1] + array[array.length - 2]);
        return array;
    }
}

function mergeSort(array) {
    //base case - if array length is one, it is already sorted
    if (array.length <= 1) {
        return array;
    }

    // array longer than one, split the array
    const midpoint = Math.floor(array.length / 2);
    const leftHalf = array.slice(0, midpoint);
    const rightHalf = array.slice(midpoint);

    // sort the left half of the array
    const leftSorted = mergeSort(leftHalf);

    // sort the right half of the array
    const rightSorted = mergeSort(rightHalf);

    // merge the two halves together
    let resultArray = [];
    // i = active index frist half
    // j = active index second half
    // k = active index sorted result
    let i = 0;
    let j = 0;
    let k = 0;

    while (i < leftSorted.length && j < rightSorted.length) {
        if (leftSorted[i] < rightSorted[j]) {
            resultArray[k++] = leftSorted[i++];
        } else {
            resultArray[k++] = rightSorted[j++];
        }
    }
    // once one of the halves becomes empty, fill from the remaining half
    while (i < leftSorted.length) {
        resultArray[k++] = leftSorted[i++];
    }
    while (j < rightSorted.length) {
        resultArray[k++] = rightSorted[j++];
    }
    // return fully merged sorted array
    return resultArray;
}

console.log(mergeSort([105, 79, 100, 110]));