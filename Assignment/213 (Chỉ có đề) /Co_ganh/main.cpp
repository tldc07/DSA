#include "Coganh.h"
//#include "Coganh.cpp"
using namespace std;
void print2D(int** arr, int x, int y){
    for (int i = 0; i < x; ++i) {
        for (int j = 0; j < y; ++j) 
        {
            if (j != y - 1) cout << arr[i][j] << " ";
            else cout << arr[i][j] << "\n";
        }
    }
}
int main (){
int** board = new int*[5];
for (int i = 0; i < 5; ++i) board[i] = new int[5];
for (int i = 0; i < 5; ++i)
    for (int j = 0; j < 5; ++j) 
        board[i][j] = 0;
for (int i = 0; i < 5; ++i)
    {
        board[i][0] = -1; 
        board[i][5-1] = 1; 
    }
    board[0][1] = -1; 
    board[0][2] = -1;
    board[0][3] = 1; 
    board[4][1] = -1; 
    board[4][2] = 1; 
    board[4][3] = 1; 
 
    print2D(board,5,5); 
    for (int i = 0; i < 5; ++i) delete board[i]; 
    delete[] board; 
}

