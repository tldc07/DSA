#ifndef CACHE_H
#define CACHE_H

#include "main.h"
class HeapSort;
class PositionOfAddr{
private: 
    int addr;
    int index_in_cache; 
public: 
    PositionOfAddr();
    int getAddr() const; 
    int getIndexInCache() const;
    void setIndex(int index); 
    void setAddr(int addr); 
    void set(int index,int addr); 
};
class Pair{
public: 
    int first; 
    int second; 
    Pair();
    Pair(int first, int second);
};
class StackNode {
public:
    StackNode* next;
    int addr;
    StackNode();
    StackNode(int addr);
}; 
class HeapData{
private: 
    int callCount;
    int indexInCache;
    int addr; 
public:
    HeapData();
    void plusCount(); 
    int getCount() const;
    int getIndexInCache() const;
    void setIndex(int index);
    void set(int index, int addr);
    void setAddr(int addr); 
    int getAddr() const;
    HeapData& operator= (const HeapData& other); 
};
class Node{
public:
    PositionOfAddr addrInCache; 
    Node* left; 
    Node* right;   
    Node();
    Node(int indexInCache, int addr);
}; 

class HashTable{
private: 
    PositionOfAddr* tbl;
    int capacity;
    int size;  
public: 
        HashTable(int capacity); 
        HashTable(); 
        ~HashTable(); 
        // int contains(const int& address); 
        void insert(const int& indexInCache, const int& addr); 
        void reInit(int MAX_SIZE); 
        int* print(Elem** cache, const int& size);
}; 
class Stack{
private: 
    StackNode* head;
    StackNode* tail; 
    int count; 
public:
    Stack();
    ~Stack();
    void push_back(const int& addr); 
    bool removePos (const int& addr);
    bool removeData (const int& addr);
    void clear();
    bool isEmpty();
    Pair getOrder(int first, int second) const;  
    void pop_back(); 
    int  getPosInStack(const int& addr) const; 
};
class SearchEngine {
protected: 
    Elem** arr; 
    HashTable tbl; 
    int count; 
    int capacity;
public: 
    SearchEngine();
    virtual ~SearchEngine() {};
// interface with cache ////////////////////
            void            reInit(int MAX_SIZE);
            void            update(const int& indexToUpdate, const int& addr, Data* cont, bool sync); // update in cache, stack, hashtable, bst
virtual     void            add(const int& indexToAdd, const int& addr, Data* cont, bool sync) = 0; // add in cache, stack, hashtable, bst
virtual     int             remove(const int& addr) = 0; 
            Elem*           get(const int& indexInCache); 
            bool            isFull();
virtual     int             searchTree(const int& addr) = 0; 
            int             getCount() const; 
            void            printHashTable();  
            void            printCache();
            void            printHeap(int* heapOrder);
virtual     void            printBST(string order) = 0;
virtual     Data*           readDataFromCache (const int& indexOfAddr) = 0;

};
class BST : public SearchEngine{
private: 
    Node*           root; 
protected: 
    void            inOrder(Node* root, int* storeIndexInCache, int& avail);
    void            preOrder(Node* root, int* storeIndexInCache, int& avail);
    Node*           insertNode(Node*& root,Node* newData);
    Node*           removeNode(Node* root, const int& addrToDel);
   Node*            deleteMin(Node* root);
   Node*            successor(Node* root);
public:  
    BST();
    ~BST();
///////////////////////////////////////////SEARCHENGINE////////////////////////////////
            void            add(const int& indexToAdd, const int& addr, Data* cont, bool sync);
            int             remove(const int& addr);
            Data*           readDataFromCache (const int& indexOfAddr);
////////////////////////////////////BST METHOD////////////////////////////////////////////////////
            void            insertTree(int indexInCache,const int& addr);
            void            removeTree(const int& addrToDel); 
            int             searchTree(const int& addrToFind); // return -1 if not found
            void            eraseTree(Node* root); 
            int*            helpPrintTree(const string &order);
            void            printBST(string order);
            void            prettyPrintTree(Node* node, string prefix, bool isLeft);
 //   void            update(const int& indexToUpdate, const int& addr, Data* cont, bool sync);
};
class ReplacementPolicy {
protected:
    HeapData* arr; 
    Stack lastAct; 
    int count; 
    int capacity;
    string changeRule; 
    virtual void reHeapUp(HeapData* arr, int pos) = 0; 
    virtual void reHeapDown(HeapData* arr, int pos, int last) = 0;
    void bubbleSort(HeapData* cloneHeap, int size); 
    PositionOfAddr removeHeap(int last);
    virtual HeapData removeAt(const int& arr) = 0;
    bool insertUpdateHeap(const HeapData& oldNode);
    void bubbleSort(HeapData* cloneHeap); 
    int eleToDel(const string& changeRule); 
public: 
    ReplacementPolicy();
    virtual ~ReplacementPolicy(){}
    PositionOfAddr remove();
    bool insertHeap(const int& indexInCache, const int& addr);
    virtual int* print() = 0;
    void update(const int& addr);  // we do rebuild Heap in this function too. 
};


class MFU : public ReplacementPolicy {
protected: 
     void reHeapUp(HeapData* arr, int pos); 
     void reHeapDown(HeapData* arr, int pos, int last);
     HeapData removeAt(const int& arr); 
public:
    MFU();
     int* print(); 
     ~MFU();
}; 
class LFU : public ReplacementPolicy {
protected: 
     void reHeapUp(HeapData* arr, int pos); 
     void reHeapDown(HeapData* arr, int pos, int last);
     HeapData removeAt(const int& arr);
public:
    LFU();
     int* print(); 
     ~LFU();
};
class MFRU: public ReplacementPolicy {
protected: 
     void reHeapUp(HeapData* arr, int pos); 
     void reHeapDown(HeapData* arr, int pos, int last);
     HeapData removeAt(const int& arr); 
public:
    MFRU();
    ~MFRU();
      int* print();
};
class LFRU: public ReplacementPolicy {
protected: 
     void reHeapUp(HeapData* arr, int pos); 
     void reHeapDown(HeapData* arr, int pos, int last);
     HeapData removeAt(const int& arr);
public:
    LFRU();
     int* print(); 
     ~LFRU();
};
#endif


// class HeapSort{ 
// protected: 
//     void reHeapDown(HeapData* arr, int* addressOrder, int pos, int last,const int& size);
//     Pair getOrder(int* addressOrder, const int& count, int first, int second);
//     void reHeapDownMinHeap(HeapData* arr, int* addressOrder, int pos, int last,const int& size);
// public: 
//     void sortMaxHeap(HeapData* arr, int* addressOrder, const int& size);
//     void sortMinHeap(HeapData* arr, int* addressOrder, const int& size); 
// };