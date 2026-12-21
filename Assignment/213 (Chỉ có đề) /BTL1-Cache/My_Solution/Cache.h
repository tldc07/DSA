#ifndef CACHE_H
#define CACHE_H

#include "main.h"
#ifdef _DEBUG
#define NEW_DBG new( _NORMAL_BLOCK , __FILE__ , __LINE__ )
// Replace _NORMAL_BLOCK with _CLIENT_BLOCK if you want the
// allocations to be of _CLIENT_BLOCK type
#else
#define NEW_DBG new
#endif
struct PositionOfAddr{
    int addr;
    int pos; 
    PositionOfAddr(){
        addr = 0; 
        pos = 0; 
    }
    PositionOfAddr(int addr, int pos){
        this->addr = addr;
        this->pos = pos;
    }
//    PositionOfAddr& operator=(const PositionOfAddr& other){
 //       this->addr = other.addr;
 //       this->pos = other.pos;
 //       return *this;  
   // }
}; 
class Node{
public:
    PositionOfAddr data; 
    Node* left; 
    Node* right;   
    Node()
    {
        data.addr = 0;
        data.pos = 0;
        this->left = NULL; 
        this->right = NULL; 
    }
    Node(const PositionOfAddr& data){
        this->data.addr = data.addr;
        this->data.pos = data.pos;
        this->left = NULL; 
        this->right = NULL; 
    }
    Node(int addr, int pos){
        this->data.addr = addr;
        this->data.pos = pos;
        this->left = NULL; 
        this->right = NULL; 
    }
};
class BST{
public: 
private: 
    Node*           root; 
    void            inOrder(Node* root,vector<int>& listIndex);
    void            preOrder(Node* root,vector<int>& listIndex);
    Node*           insertNode(Node* root,const PositionOfAddr& AddrToSave);
    Node*           removeNode(Node* root, const int& addrToDel);
   // PositionOfAddr  predecessor(Node* root);
   Node*            deleteMin(Node* root);
   Node*            successor(Node* root);
public:  
    BST() {
        root = NULL; 
    }
    ~BST(){
        this->erase(root); 
    }
    void            insert(const PositionOfAddr& AddrToSave);
    void            remove(const int& addrToDel); 
    PositionOfAddr  search(const int& addrToFind);
    void            traverse(string command,vector<int>& listIndex); 
    void            erase(Node* root); 
    //void          prettyPrintTree(Node* node, string prefix, bool isLeft); 
}; 
class Cache {
        Elem** arr;
        int p;
        BST myTree;
        list<PositionOfAddr> addOrder; 
	public:
    Cache(int s) {
        arr = NEW_DBG Elem*[s];
        for (int i = 0; i < s; i++){
            arr[i] = NEW_DBG Elem(-1,NULL,false);
        }
        p = 0;
    }
    ~Cache() {
        for (int i = 0 ; i < MAXSIZE; ++i) delete arr[i]; 
        delete[] arr;
    }
		Data* read(int addr);
		Elem* put(int addr, Data* cont);
		Elem* write(int addr, Data* cont);
    //    void moveArr(int addr, Data* cont, bool sync); 
        void print();
		void preOrder();
		void inOrder();
};

#endif