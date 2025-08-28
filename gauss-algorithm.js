export default function gaussElimination(augmentedMatrix) {
  if (!augmentedMatrix || augmentedMatrix.length === 0) return;
  let [i, j] = [0, 0];
  let pivotIndexValue = 0;

  while (i < augmentedMatrix.length - 1) {
    const value = augmentedMatrix[i][j];
    let nextRowIndex = i + 1;
    if (value !== 0) {
      while (nextRowIndex < augmentedMatrix.length) {
        let nextColumnValue = augmentedMatrix[nextRowIndex][j];
        let isScalarComputation = false;
        if (nextColumnValue !== 0) {
          let pivotColumnIndex = j;
          pivotIndexValue = pivotColumnIndex;
          while (pivotColumnIndex < augmentedMatrix[nextRowIndex].length) {
            // mutate all the values in this row...
            // console.log( nextColumnValue );

            const absoluteValue = Math.abs(value);
            const absoluteNextColumnValue = Math.abs(nextColumnValue);
            if (
              absoluteNextColumnValue >= absoluteValue &&
              absoluteNextColumnValue % absoluteValue === 0
            ) {
              augmentedMatrix[nextRowIndex][pivotColumnIndex] =
                (nextColumnValue / value) *
                  -1 *
                  augmentedMatrix[i][pivotColumnIndex] +
                augmentedMatrix[nextRowIndex][pivotColumnIndex];
            } else {
              // multiply the current row by the scalar
              augmentedMatrix[nextRowIndex][pivotColumnIndex] =
                value * augmentedMatrix[nextRowIndex][pivotColumnIndex];
              isScalarComputation = true;
            }

            pivotColumnIndex++;
          }
        }

        if (isScalarComputation) {
          isScalarComputation = false;
          continue;
        }

        nextRowIndex++;
      }

      j = pivotIndexValue + 1;
    } else {
      // we countered a zero, candidate for a swap before performing elementary ops
      let swapIndex = nextRowIndex;
      let valueBeaneathPivot = Number.NEGATIVE_INFINITY;
      let foundSwapRow = false;
      while (swapIndex < augmentedMatrix.length) {
        valueBeaneathPivot = augmentedMatrix[swapIndex][j];
        if (valueBeaneathPivot != 0) {
          foundSwapRow = true;
          break;
        }
        swapIndex++;
      }

      if (foundSwapRow) {
        const temp = augmentedMatrix[i];
        augmentedMatrix[i] = [...augmentedMatrix[swapIndex]];
        augmentedMatrix[swapIndex] = [...temp];
      } else {
        pivotIndexValue = j + 1;
        j = pivotIndexValue;
      }

      continue;
    }
    i = i + 1;
  }

  return augmentedMatrix;
}

gaussElimination([
  //   [1, 4, 3, 11],
  //   [2, 10, 7, 27],
  //   [1, 1, 2, 5]

  //   [0, 1, 2, 2],
  //   [2, 1, -2, 3],
  //   [4, -1, -10, 4],

  // [1, 2, -2, 2, 3],
  // [1, 2, -1, 3, 5],
  // [1, 2, -3, 1, 1]

  [65, 84, 16, 546],
  [81, 105, 20, 682],
  //   [84, 110, 21, 713]
]);
