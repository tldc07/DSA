#ifndef COGANH_H
#define COGANH_H
#include <iostream>
#include <vector>
#include <cmath>
#include <algorithm>
#include <ctime>
struct Position
{
    int x; int y;
    Position(){x = y = 0;}
    Position(int a, int b)
    {
        x = a; y = b;
    }
};
struct Move
{
    Position pos_start, pos_end;
    Move(Position s, Position e)
    {
        pos_start = s; pos_end = e;
    }
};
// vector <Move> get_valid_moves(int** board, int player);
// vector <Position> ganh(int** board, Move m, int player);
// vector <Position> vay(int** board, Move m, int player);
// vector <Position> bay_or_mo(Move m, int** current_board, int** previous_board, int player);
// void act_move(int** current_board, int** previous_board, Move m, int player);
#endif /* Coganh.h */