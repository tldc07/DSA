#include "main.h"
static bool isReInited = false;
void swap (HeapData* a, HeapData* b){
    HeapData temp = *a; 
    *a = *b; 
    *b = temp; 
    return; 
}
Pair::Pair() {
    this->first = 0; 
    this->second = 0; 
}
Pair::Pair(int first , int second) {
    this->first = first; 
    this->second = second; 
}
StackNode::StackNode() {
    this->next = NULL;
    this->addr = -1;
}
StackNode::StackNode(int addr) {
    this->next = NULL;
    this->addr = addr;
}
HeapData::HeapData() {
    this->callCount = 1;
    this->indexInCache = 0;
    this->addr = 0;
}
Node::Node() {
    this->left = NULL;
    this->right = NULL;
}
Node::Node(int indexInCache, int addr) {
    addrInCache.set(indexInCache, addr);
    this->left = NULL;
    this->right = NULL;
}
SearchEngine::SearchEngine() {
    this->count = 0;
    this->capacity = MAXSIZE;
    this->arr = new Elem * [MAXSIZE];
    for (int i = 0; i < MAXSIZE; i++) {
        arr[i] = new Elem(-1, NULL, false);
    } 
}
void SearchEngine::reInit(int MAX_SIZE) {
    if (MAX_SIZE == 5) return;
    for (int i = 0; i < 5; i++) {
        delete arr[i]; 
    }
    delete[] arr; 
    this->arr = new Elem * [MAX_SIZE];
    this->capacity = MAX_SIZE;
    for (int i = 0; i < MAX_SIZE; ++i)  arr[i] = new Elem(-1, NULL, false);
    tbl.reInit(MAX_SIZE); 
}
void HashTable::reInit(int MAX_SIZE) {
    if (MAX_SIZE == 5) return;
    delete[] this->tbl;
    this->tbl = new PositionOfAddr [MAX_SIZE];
        this->capacity = MAX_SIZE;
    for (int i = 0; i < MAX_SIZE; ++i)  tbl[i].set(-1, -1); 
}
BST::BST() {
    this->root = NULL;
}
BST::~BST() {
    for (int i = 0; i < this->capacity; i++) delete arr[i];
    delete[] this->arr;
    this->eraseTree(root);
}
ReplacementPolicy::ReplacementPolicy() {
    this->count = 0;
    this->capacity = MAXSIZE;
    this->arr = new HeapData[this->capacity];
    for (int i = 0; i < this->capacity; ++i) {
        this->arr[i].set(-1, -1);
    }
}
MFU::MFU() {
    this->changeRule = "MFU";
}
MFU::~MFU() {
    if (this->capacity == 0) return;
    delete[] this->arr;
}
LFU::LFU() {
    this->changeRule = "LFU";
}
LFU::~LFU() {
    if (this->capacity == 0) return;
    delete[] this->arr;
}
MFRU::MFRU() {
    this->changeRule = "MFRU";
}
MFRU::~MFRU() {
    if (this->capacity == 0) return;
    delete[] this->arr;
}
LFRU::LFRU() {
    this->changeRule = "LFRU";
}
LFRU::~LFRU() {
    if (this->capacity == 0) return;
    delete[] this->arr;
}
Cache::Cache(SearchEngine* s,ReplacementPolicy* r):rp(r),s_engine(s) {}
Cache::~Cache(){
	delete rp;
	delete s_engine;
}
Data* Cache::read(int addr) {
    if (isReInited == false) {
        s_engine->reInit(MAXSIZE); 
        isReInited = true; 
    }
    Data*res =  s_engine->readDataFromCache(addr);
    if (res == NULL) return NULL; 
    rp->update(addr); 
    return res;  
}
Elem* Cache::put(int addr, Data* cont) {
    if (isReInited == false) {
        s_engine->reInit(MAXSIZE);
        isReInited = true;
    }
    int resPos = s_engine->searchTree(addr);
    if (resPos != -1){
        s_engine->update(resPos,addr,cont,true);
        rp->update(addr); 
        return NULL;
    }
   if (s_engine->isFull() == true){       
    PositionOfAddr indexAndAddrToDel = rp->remove();
    // WORK WITH REPLACEMENT POLICY HERE
    Elem* test = s_engine->get(indexAndAddrToDel.getIndexInCache()); 
    Elem* removed = new Elem(test->addr,test->data,test->sync);
    
    int indexRemoved = s_engine->remove(indexAndAddrToDel.getAddr()); 

    s_engine->add(indexRemoved,addr,cont,true); // add BST, Cache, hashtable
    rp->insertHeap(indexRemoved,addr); 
    return removed;
   }
   int indexToAdd = s_engine->getCount(); 
   s_engine->add(indexToAdd,addr,cont,true); // dont forget to increase the count ! 
   rp->insertHeap(indexToAdd,addr); 
   /// this->myTree.insert(addr,cont,true); 
    return NULL;
}
Elem* Cache::write(int addr, Data* cont) {
    if (isReInited == false) {
        s_engine->reInit(MAXSIZE);
        isReInited = true;
    }
    int resPos = s_engine->searchTree(addr);
    if (resPos != -1){
        s_engine->update(resPos,addr,cont,false);
        rp->update(addr); 
        return NULL; 
    }
    if (s_engine->isFull() == true){       
    PositionOfAddr indexAndAddrToDel =rp->remove();
    // WORK WITH REPLACEMENT POLICY HERE
    Elem* test = s_engine->get(indexAndAddrToDel.getIndexInCache()); 
    Elem* removed = new Elem(test->addr,test->data,test->sync); 
    
    int indexRemoved = s_engine->remove(indexAndAddrToDel.getAddr()); 

    s_engine->add(indexRemoved,addr,cont,false); // add BST, Cache, hashtable
    rp->insertHeap(indexRemoved,addr); 
    return removed;
   }
   int indexToAdd = s_engine->getCount(); 
   s_engine->add(indexToAdd,addr,cont,false); // dont forget to increase the count ! 
   rp->insertHeap(indexToAdd,addr); 
    return NULL;
}
void Cache::printRP() {
    int* listIdx = rp->print();
 this->s_engine->printHeap(listIdx); 
    delete[] listIdx; 
}
void Cache::printSE() {
    cout << "Print BST in inorder:\n";
    s_engine->printBST("inOrder");
    cout << "Print BST in preorder:\n"; 
    s_engine->printBST("preOrder"); 
}
void Cache::printLP() {
    cout << "Prime memory\n"; 
    s_engine->printCache(); 
    cout << "Hash table memory\n"; 
    s_engine->printHashTable();  
}
//////////////////////////////PositionOfAddr DECLARATION //////////////////////////
PositionOfAddr::PositionOfAddr(){this->addr = -1; this->index_in_cache = -1; }
int PositionOfAddr::getAddr() const {return this->addr; }
int PositionOfAddr::getIndexInCache() const {return this->index_in_cache;}
void PositionOfAddr::setIndex(int index){this->index_in_cache = index; }
void PositionOfAddr::setAddr(int addr){this->addr = addr;}
void PositionOfAddr::set(int index,int addr){this->index_in_cache = index; this->addr = addr;  } 
////////////////////////////END///////////////////////////////////////////
//////////////////////////////HEAPDATA IMPLEMENTATION////////////////////
void HeapData::plusCount() {++this->callCount;}
int HeapData::getCount() const {return this->callCount;}
void HeapData::setIndex(int index){this->indexInCache = index;}
int HeapData::getIndexInCache() const {return this->indexInCache;}
void HeapData::setAddr(int addr){this->addr = addr;}
int HeapData::getAddr() const {return this->addr;}
void HeapData::set(int index,int addr){this->indexInCache = index; this->addr = addr; this->callCount = 1;}
HeapData& HeapData::operator= (const HeapData& other){
    this->callCount = other.getCount(); 
    this->indexInCache = other.getIndexInCache(); 
    this->addr = other.getAddr();
    return *this; 
}
///////////////////////////////////END//////////////////////////////////
////////////////////////////ReplacementPolicy implementatiom///////////////////////////////////////////
bool ReplacementPolicy::insertHeap(const int& indexInCache, const int& addr){
    if (this->count == this->capacity) return false;
    this->arr[this->count].set(indexInCache,addr); 
    if (this->changeRule.size() == 4) lastAct.push_back(addr);  // changeRules = MFRU or LFRU
    this->reHeapUp(arr,this->count);
    this->count = this->count + 1;
    return true; 
}
PositionOfAddr ReplacementPolicy::removeHeap(int last){
    PositionOfAddr result; 
    if (this->count == 0) return result;
    result.set(this->arr[0].getIndexInCache(),this->arr[0].getAddr()); 
    this->arr[0] = this->arr[last];
    this->reHeapDown(this->arr,0,last - 1);
    --this->count;
    return result;  
}

void ReplacementPolicy::update(const int& addr){
    int address = 0; 
    if (addr == -1) return; 
    for (int i = 0; i < this->count ; ++i){
        address = this->arr[i].getAddr();
        if (address == addr){
                this->arr[i].plusCount();
                HeapData temp  = this->removeAt(i);
                bool test = this->insertUpdateHeap(temp); 
                if (this->changeRule.size() == 4) {
                    lastAct.removeData(addr); 
                    lastAct.push_back(addr); 
                }
            break; 
        }
    }

    return; 
}
PositionOfAddr ReplacementPolicy::remove(){
      PositionOfAddr result;
        if (this->changeRule.size() == 4) {
            int addrToDel = this->eleToDel(this->changeRule); 
            HeapData res = this->removeAt(addrToDel); 
            lastAct.removeData(res.getAddr());
            result.set(res.getIndexInCache(),res.getAddr()); 
            return result; 
            }
    result = this->removeHeap(this->count - 1);
    return result; 
}
bool ReplacementPolicy::insertUpdateHeap(const HeapData& oldNode){
     if (this->count == this->capacity) return false;
    this->arr[this->count] = oldNode;
    this->reHeapUp(arr,this->count);
    this->count = this->count + 1;
    return true; 
}
void ReplacementPolicy::bubbleSort(HeapData* cloneHeap, int size){
     int i = 0;
     int j = 0;
     bool cmp = false; 
    for (i = 0; i < size; i++){
        cmp = false; 
        for (j = 0; j < size - 1; j++){
            if (cloneHeap[j].getCount() > cloneHeap[j + 1].getCount()){
                cmp = true; 
                swap(&cloneHeap[j], &cloneHeap[j + 1]);
            }
            else if (cloneHeap[j].getCount() == cloneHeap[j+1].getCount()){
                cmp = true; 
                 Pair pr = this->lastAct.getOrder(cloneHeap[j].getAddr(), cloneHeap[j+1].getAddr());
                if (pr.first > pr.second) swap(&cloneHeap[j], &cloneHeap[j+1]);
            }
        }
        if (cmp == false) break; 
    }
}

////////////////////////////End///////////////////////////////////////////
////////////////////////MFU - MAX HEAP IMPLEMENTATION/////////////////////////
void MFU::reHeapUp(HeapData* arr, int pos){
    if (pos > 0){
        int parent = (pos-1)/2; 
        if (arr[pos].getCount() > arr[parent].getCount()){
            swap(&arr[pos],&arr[parent]); 
            this->reHeapUp(arr,parent); 
        }
    }
    return; 
}
void MFU::reHeapDown(HeapData* arr, int pos, int last){
    int leftChild = pos*2 + 1; 
    int rightChild = pos*2 + 2; 
    int largeChild = pos; 
    if (leftChild <= last){
        if (rightChild <= last && arr[rightChild].getCount() >= arr[leftChild].getCount()){
            largeChild = rightChild;    
        }
        else largeChild = leftChild; 
    }
       if (largeChild != pos){
            swap(&arr[largeChild],&arr[pos]);
            reHeapDown(arr,largeChild,last); 
        }
    return; 
}
int* MFU::print(){
    int* getIdx = new int[MAXSIZE]; 
    for (int i = 0; i < MAXSIZE; ++i){
        getIdx[i] = -1; 
    }
    int avail = 0; 
    for (int i = this->count - 1; i >= 0; --i){ 
        getIdx[avail] = this->arr[i].getIndexInCache();
        ++avail;  
    }
    return getIdx; 
}
HeapData MFU::removeAt(const int& indexToRemove){
    HeapData result; 
    if (this->count == 0) return result;
    if (indexToRemove < 0) return result;
    if (indexToRemove >= this->count) return result;
        result = this->arr[indexToRemove]; 
    if (indexToRemove == 0){
                PositionOfAddr temp = this->removeHeap(this->count - 1); 
                return result;
            }   
    if (indexToRemove == this->count - 1){
        --this->count; 
        return result; 
    }
    int parent = (indexToRemove - 1) / 2; 
    this->arr[indexToRemove] = this->arr[this->count - 1];       
    --this->count; 
    if (this->arr[indexToRemove].getCount() > this->arr[parent].getCount()) this->reHeapUp(this->arr,indexToRemove);
    else this->reHeapDown(this->arr,indexToRemove,this->count - 1);
    
    return result;  
}
////////////////////////////END///////////////////////////////////////////
////////////////////////LFU - MIN HEAP IMPLEMENTATION/////////////////////////
void LFU::reHeapUp(HeapData* arr, int pos){
    if (pos > 0){
        int parent = (pos-1)/2; 
        if (arr[pos].getCount() < arr[parent].getCount()){
            swap(&this->arr[pos],&this->arr[parent]);
            this->reHeapUp(arr,parent); 
        }
    }
    return; 
}
void LFU::reHeapDown(HeapData* arr, int pos, int last){
    int leftChild = pos*2 + 1; 
    int rightChild = pos*2 + 2; 
    int smallChild = pos; 
    if (rightChild <= last && arr[rightChild].getCount() <= arr[smallChild].getCount()){
    smallChild = rightChild;
   }
   if (leftChild <= last && arr[leftChild].getCount() <= arr[smallChild].getCount()){
    smallChild = leftChild; 
   }
   if(smallChild != pos){
            swap(&this->arr[smallChild],&this->arr[pos]);
            this->reHeapDown(arr,smallChild,last); 
   }
    return; 
}
int* LFU::print(){
    int* getIdx = new int [this->capacity]; 
    for (int i = 0; i < this->capacity; ++i) getIdx[i] = -1; 
    for (int i = 0; i < this->count; ++i){
        getIdx[i] = this->arr[i].getIndexInCache();
    }
    return getIdx; 
}
HeapData LFU::removeAt(const int& indexToRemove){
    HeapData result; 
    if (this->count == 0) return result;
    if (indexToRemove < 0) return result;
    if (indexToRemove >= this->count) return result;
        result = this->arr[indexToRemove]; 
    if (indexToRemove == 0){
                PositionOfAddr temp = this->removeHeap(this->count - 1); 
                return result;
            }   
    if (indexToRemove == this->count - 1){
        --this->count; 
        return result; 
    }
    int parent = (indexToRemove - 1) / 2; 
    this->arr[indexToRemove] = this->arr[this->count - 1];       
    --this->count; 
    if (this->arr[indexToRemove].getCount() < this->arr[parent].getCount()) this->reHeapUp(this->arr,indexToRemove);
    else this->reHeapDown(this->arr,indexToRemove,this->count - 1);
    
    return result;   
}
////////////////////////////END///////////////////////////////////////////
////////////////////////MFRU - Most Frequently Recently Used  MAX HEAP IMPLEMENTATION/////////////////////////
void MFRU::reHeapUp(HeapData* arr, int pos){
     if (pos > 0){
        int parent = (pos-1)/2; 
        if (arr[pos].getCount() > arr[parent].getCount()){
            swap(&arr[pos],&arr[parent]);
            this->reHeapUp(arr,parent); 
        }
    }
    return; 
}
void MFRU::reHeapDown(HeapData* arr, int pos, int last){
     int leftChild = pos*2 + 1; 
    int rightChild = pos*2 + 2; 
    int largeChild = pos; 
    if (leftChild <= last){
        if (rightChild <= last && arr[rightChild].getCount() > arr[leftChild].getCount()){
            largeChild = rightChild; 
        }
        else if (rightChild <= last && arr[rightChild].getCount() == arr[leftChild].getCount()){
            largeChild = rightChild; 
        }
        else largeChild = leftChild;
    }
     if (largeChild != pos){
            swap(&arr[largeChild],&arr[pos]);
            reHeapDown(arr,largeChild,last); 
        }
    return; 
}
int ReplacementPolicy::eleToDel (const string& changeRule){
    if (changeRule.size() < 4) return 0; 
    if (changeRule == "MFRU"){
    Pair eleToFind;
    eleToFind.first = 0; 
    eleToFind.second = 0; 
    int addressInCache = 0; 
    int order = 0; 
    for (int i = 0; i < this->count; ++i){
        if (eleToFind.first  < this->arr[i].getCount()) eleToFind.first = this->arr[i].getCount();
    }
    for (int i = 0 ; i < this->count; ++i){
        if (this->arr[i].getCount() == eleToFind.first){
            int order_i = this->lastAct.getPosInStack(this->arr[i].getAddr()); 
            if (order_i > order){
                eleToFind.second = this->arr[i].getAddr(); 
                order = order_i;
                addressInCache = i; 
            }
        }
    }
    return addressInCache;  // return address of element to delete. 
    }
    if (this->count == 0) return 0; 
    Pair eleToFind;
    eleToFind.first = 1e5; 
    eleToFind.second = 0; 
    int addressInCache = 0; 
    int order = 0; 
    for (int i = 1; i < this->count; ++i){
        if (eleToFind.first  > this->arr[i].getCount()) eleToFind.first = this->arr[i].getCount();
    }
    bool intro = true;
    int order_i = 0; 
    for (int i = 0 ; i < this->count; ++i){
        if (this->arr[i].getCount() == eleToFind.first){
            if (intro == true){
                eleToFind.second = this->arr[i].getAddr(); 
                order = this->lastAct.getPosInStack(this->arr[i].getAddr());
                intro = false;
                addressInCache = i; 
                continue;  
            }
            order_i = this->lastAct.getPosInStack(this->arr[i].getAddr()); 
            if (order > order_i){
                eleToFind.second = this->arr[i].getAddr(); 
                order = order_i; 
                addressInCache = i;
            }
        }
    }
    return addressInCache;  // return address of element to delete. 
}
int* MFRU::print(){
    HeapData* cloneHeap = new HeapData[this->capacity]; 
    for (int i = 0; i < this->count; ++i){
        cloneHeap[i] = this->arr[i];
    }
    this->bubbleSort(cloneHeap,this->count); 

    int* getIdx = new int [this->capacity];
    for (int i = 0; i < this->capacity; ++i) {
        getIdx[i] = -1;
    } 
    int avail = 0;
    for (int i = this->count - 1; i >= 0; --i){
        getIdx[avail] = cloneHeap[i].getIndexInCache();
        ++avail;  
    }
    delete[] cloneHeap; 
    return getIdx; 
} 
HeapData MFRU::removeAt(const int& indexToRemove){
     HeapData result; 
    if (this->count == 0) return result;
    if (indexToRemove < 0) return result;
    if (indexToRemove >= this->count) return result;
        result = this->arr[indexToRemove]; 
    if (indexToRemove == 0){
                PositionOfAddr temp = this->removeHeap(this->count - 1);
                lastAct.removeData(temp.getAddr());
                return result;
            }   
    if (indexToRemove == this->count - 1){
        --this->count;
        lastAct.removeData(result.getAddr()); 
        return result; 
    }
    int parent = (indexToRemove - 1) / 2; 
    this->arr[indexToRemove] = this->arr[this->count - 1];       
    --this->count; 
    if (this->arr[indexToRemove].getCount() > this->arr[parent].getCount()) this->reHeapUp(this->arr,indexToRemove);
    else this->reHeapDown(this->arr,indexToRemove,this->count - 1);
   
    lastAct.removeData(result.getAddr());   
    return result;
}
////////////////////////////END///////////////////////////////////////////
////////////////////////LFRU - Least Frequently Recently Used - MIN HEAP IMPLEMENTATION/////////////////////////
void LFRU::reHeapUp(HeapData* arr, int pos){
     if (pos > 0){
        int parent = (pos-1)/2; 
        if (arr[pos].getCount() < arr[parent].getCount()){
            swap(&arr[pos],&arr[parent]);
            this->reHeapUp(arr,parent); 
        }
    }
    return; 
}
void LFRU::reHeapDown(HeapData* arr, int pos, int last){
     int leftChild = pos*2 + 1; 
    int rightChild = pos*2 + 2; 
    int smallChild = pos; 
    if (rightChild <= last && arr[rightChild].getCount() <= arr[smallChild].getCount()){
    smallChild = rightChild;
   }
   if (leftChild <= last && arr[leftChild].getCount() <= arr[smallChild].getCount()){
    smallChild = leftChild; 
   }
   if(smallChild != pos){
            swap(&this->arr[smallChild],&this->arr[pos]);
            this->reHeapDown(arr,smallChild,last); 
   }
}
int* LFRU::print(){
     HeapData* cloneHeap = new HeapData[this->capacity]; 
    for (int i = 0; i < this->count; ++i){
        cloneHeap[i] = this->arr[i];
    }
    this->bubbleSort(cloneHeap,this->count); 
    int* getIdx = new int [this->count];
    for (int i = 0 ; i < this->count; ++i){
        getIdx[i] = cloneHeap[i].getIndexInCache();
    }
    delete[] cloneHeap; 
    return getIdx; 
} 
HeapData LFRU::removeAt(const int& indexToRemove){
     HeapData result; 
    if (this->count == 0) return result;
    if (indexToRemove < 0) return result;
    if (indexToRemove >= this->count) return result;
        result = this->arr[indexToRemove]; 
    if (indexToRemove == 0){
                PositionOfAddr temp = this->removeHeap(this->count - 1);
                lastAct.removeData(result.getAddr()); 
                return result;
            }   
    if (indexToRemove == this->count - 1){
        --this->count; 
        lastAct.removeData(result.getAddr());
        return result; 
    }
    int parent = (indexToRemove - 1) / 2; 
    this->arr[indexToRemove] = this->arr[this->count - 1];       
    --this->count; 
    if (this->arr[indexToRemove].getCount() < this->arr[parent].getCount()) this->reHeapUp(this->arr,indexToRemove);
    else this->reHeapDown(this->arr,indexToRemove,this->count - 1);
    lastAct.removeData(result.getAddr());
    return result;  
}

////////////////////////////END///////////////////////////////////////////
////////////////////////////SearchEngine implementatiom///////////////////////////////////////////
void SearchEngine::update(const int& indexToUpdate, const int& addr, Data* cont, bool sync){
    if (indexToUpdate < 0) return; 
    if (indexToUpdate >= this->capacity) return;
    delete this->arr[indexToUpdate]->data;
    this->arr[indexToUpdate]->data = cont; 
    this->arr[indexToUpdate]->sync = sync;  
} 
void BST::add(const int& indexToAdd, const int& addr, Data* cont, bool sync){
    if (this->count == this->capacity) return;
    if (indexToAdd >= this->capacity) return;
    if (indexToAdd < 0) return; 
    this->insertTree(indexToAdd,addr);
    this->arr[indexToAdd]->addr = addr; 
    this->arr[indexToAdd]->data = cont; 
    this->arr[indexToAdd]->sync = sync;
    ++this->count; 
    return; 
} 
int BST::remove(const int& addr){
    this->removeTree(addr);
  //  tbl.remove(addr);
    int idxRemoved = -1; 
        for (int i = 0; i < this->count; ++i){
        if (this->arr[i]->addr == addr){
            this->arr[i]->addr = -1; 
            this->arr[i]->sync = false;
            delete this->arr[i]->data; 
            this->arr[i]->data = NULL; 
            idxRemoved = i; 
        }
    }
    --this->count;
    return idxRemoved;      
}
void SearchEngine::printHashTable(){
    int* getIndex = this->tbl.print(this->arr,this->count);
    int idx = 0; 
    for (int i = 0; i < capacity; ++i){
        idx = getIndex[i]; 
        if (idx == -1) break; 
        else this->arr[idx]->print();
    }
    delete[] getIndex;
} 
void SearchEngine::printCache(){
    for (int i = 0; i < this->count; ++i){
            this->arr[i]->print(); 
    }
}
void BST::printBST(string order){
    int* getIndex = this->helpPrintTree(order);
    int idx = 0;  
    for (int i = 0; i < this->capacity; ++i){
        idx = getIndex[i]; 
        if (idx == -1) break;
        this->arr[idx]->print();
    }
    delete[] getIndex;
}
Data*BST::readDataFromCache (const int& addr){
    int indexInCache = this->searchTree(addr); 
    if (indexInCache == -1) return NULL; 
    return this->arr[indexInCache]->data; 
}
bool SearchEngine::isFull(){
    if (this->count == this->capacity) return true; 
    return false; 
}
Elem* SearchEngine::get(const int& indexInCache){
    if (indexInCache == -1) return NULL; 
    return this->arr[indexInCache]; 
}
void SearchEngine::printHeap (int* heapOrder){
    if (heapOrder == NULL) return; 
    int idx = 0;
    for (int i = 0; i < this->capacity; ++i){
        idx = heapOrder[i]; 
        if (idx == -1) break; 
        this->arr[idx]->print();
    }
    return; 
}
int SearchEngine::getCount() const {return this->count;}
////////////////////////////End///////////////////////////////////////////
///////////////////////////////////////BST //////////////////////////////////////////
void BST::insertTree(int indexInCache, const int& addr){
    Node* niuNode = new Node(indexInCache,addr); 
    this->root = this->insertNode(this->root,niuNode); 
}   
void BST::removeTree(const int& addrToDel){
    this->root = this->removeNode(this->root,addrToDel);
}
int BST::searchTree(const int& addrToFind){
    if (root == NULL) return -1;
    Node* ptr = this->root;
    while (ptr != NULL){
        if (ptr->addrInCache.getAddr() > addrToFind) ptr = ptr->left; 
        else if (ptr->addrInCache.getAddr() < addrToFind) ptr = ptr->right;
        else return ptr->addrInCache.getIndexInCache(); 
    }
    return -1;  
}
Node* BST::deleteMin(Node* root) {
    if (root->left == NULL) return root->right;    
    root->left = deleteMin(root->left);
    return root;
}
Node* BST::successor(Node* root){
    root = root->right; 
    while (root->left != nullptr) 
        root = root->left;
    return root;
}

Node* BST::insertNode(Node*& root, Node* niuNode){
    if (root == NULL) return niuNode; 
    if (root->addrInCache.getAddr() < niuNode->addrInCache.getAddr()) root->right = insertNode(root->right,niuNode); 
    else root->left = insertNode(root->left,niuNode);
    return root; 
}

Node* BST::removeNode(Node* root, const int& addrToDel){
    if (root == NULL) return root; 
    if (addrToDel < root->addrInCache.getAddr()) root->left = removeNode(root->left,addrToDel); 
    else if (addrToDel > root->addrInCache.getAddr()) root->right = removeNode(root->right,addrToDel); 
    else {
         if (root->left == NULL) { // Only a right child
         Node* temp = root; 
        root = root->right; // so point to right
        delete temp;
        }
        else if (root->right == NULL){
         Node* temp = root; 
        root = root->left; 
        delete temp; 
    }
    else    {
        Node* tmp = successor(root); 
        root->addrInCache = tmp->addrInCache; //
        root->right = deleteMin(root->right); 
        delete tmp; 
        }
    }
    return root; 
}
void BST::inOrder(Node *root, int* storeIndexInCache, int& avail){
    if (root == NULL) return;
    this->inOrder(root->left,storeIndexInCache,avail);
    storeIndexInCache[avail++] = root->addrInCache.getIndexInCache();
    this->inOrder(root->right,storeIndexInCache,avail);
}
void BST::preOrder(Node* node, int* storeIndexInCache, int& avail){
    if (node == NULL) return; 
    storeIndexInCache[avail++] = node->addrInCache.getIndexInCache();
    this->preOrder(node->left,storeIndexInCache,avail);
    this->preOrder(node->right,storeIndexInCache,avail);
}
void BST::eraseTree(Node *root){
    if (root == NULL) return;
    eraseTree(root->left);
    eraseTree(root->right);
    delete root; 
}
int* BST::helpPrintTree(const string& order){
    int* storeIndexInCache = new int [this->capacity]; 
    for (int i = 0; i < this->capacity; ++i) storeIndexInCache[i] = -1; 
    int avail = 0;    
    if (order == "inOrder") this->inOrder(this->root, storeIndexInCache, avail);
    else this->preOrder(this->root,storeIndexInCache,avail); 
    return storeIndexInCache; 
}

///////////////////HASH TABLE IMPLEMENTATION ////////////////////////////
HashTable::HashTable(){
    this->tbl = new PositionOfAddr[MAXSIZE];
    for (int i = 0; i < MAXSIZE; ++i) this->tbl[i].set(-1,-1); 
    this->capacity = MAXSIZE;
    this->size = 0; 
    return;  
}
HashTable::~HashTable(){
    delete[] this->tbl;
}
void HashTable::insert(const int& indexInCache, const int& addr) {
    if (this->capacity == 0) return; 
        int idx = addr % this->capacity;
        int count = 0; 
        while (this->tbl[idx].getAddr() != -1){
            ++count;
            if (count > this->capacity) return;
            idx = (addr + count) % this->capacity;
        }
            tbl[idx].setAddr(addr); 
            tbl[idx].setIndex(indexInCache); 
            ++this->size;
            return; 
    return; 
}

int* HashTable::print(Elem** cache, const int& size){
    int* getIdx = new int[this->capacity];
    for (int i = 0; i < this->capacity; ++i){
            this->tbl[i].set(-1,-1);
    }
    for (int i = 0; i < this->capacity; ++i){
        getIdx[i] = -1;
    }
    for (int i = 0; i < size; ++i){
        this->insert(i,cache[i]->addr); 
    }
    int avail = 0; 
    for (int i = 0; i < this->capacity; ++i){
        if (this->tbl[i].getAddr() != -1){
            getIdx[avail] = this->tbl[i].getIndexInCache();
            ++avail;
        }
    }    
    return getIdx; 
}
//////////////////////////////STACK////////////////////////////////////
Stack::Stack(){
        head = nullptr; 
        tail = nullptr; 
        count = 0; 
    }
Stack::~Stack(){
    if (this->count == 0) return; 
    this->clear(); 
}
void Stack::clear(){
    if (this->count == 0) return; 
    StackNode* list = this->head; 
    StackNode* temp; 
    while (list != NULL)
    {
        temp = list; 
        list = list->next; 
        delete temp; 
    }
    delete tail; 
    tail = nullptr; 
    this->head = nullptr; 
    this->count = 0; 
}
void Stack::push_back(const int& addr){   
    StackNode* niuNode = new StackNode(addr); 
    if (this->count == 0) {
        this->head = niuNode; 
        this->head->next = this->tail; 
        ++this->count; 
        return; 
    }
    if (this->count == 1){
        this->tail = niuNode;
        this->head->next = this->tail;
        tail->next = nullptr;   
        ++this->count;   
        return; 
    }
    this->tail->next = niuNode; 
    tail = niuNode; 
    tail->next = nullptr; 
    ++this->count; 
    return; 
}
bool Stack::removePos (const int& pos){
    if (this->head == NULL) return false; 
    if (pos >= this->count) return false;
    if (pos == 0)
    {
        StackNode* list = head; 
        head = head->next; 
        delete list; 
        --this->count; 
        return true; 
    }
    if (pos == this->count - 1)
    {
        StackNode* prev = head; 
        while (prev->next->next != NULL) prev = prev->next; 
        tail = prev; 
        StackNode* temp = prev->next; 
        delete temp;
        tail->next = NULL; 
        --this->count; 
        return true; 
    }
    StackNode* current = head; 
    StackNode* prev = NULL;
    int cnt = 0;  
    while (current != NULL)
    {
        if (cnt == pos) break; 
        ++cnt; 
        prev = current; 
        current = current->next; 
    }
    prev->next = current->next; 
    delete current; 
    --this->count; 
    return true; 
} 
bool Stack::isEmpty(){
    if (this->count == 0) return true;
    return false; 
}
Pair Stack::getOrder(int first, int second) const {
    Pair result;
    if (this->count < 2) return result; 
    StackNode* list = this->head;
    int cnt = 0; 
    while (list != NULL){
        if (list->addr == first) {
            result.first = cnt;
            break; 
        } 
        list = list->next; 
        ++cnt; 
    }
    list = this->head; 
    cnt = 0; 
    while (list != NULL){
        if (list->addr == second) {
            result.second = cnt; 
            break; 
        }
        ++cnt; 
        list = list->next; 
    } 
    return result; 
}
bool Stack::removeData (const int& addr){
    if (head == NULL) return false; 
    if (addr == head->addr)
    {
        StackNode* list = head; 
        head = head->next; 
        delete list; 
        --this->count; 
        return true; 
    }
    if (addr == tail->addr)
    {
        StackNode* prev = head; 
        while (prev->next->next != NULL) prev = prev->next; 
        tail = prev; 
        StackNode* temp = prev->next; 
        delete temp;
        tail->next = NULL; 
        --this->count; 
        return true; 
    }
    StackNode* current = head; 
    StackNode* prev = NULL;
    int cnt = 0;  
    while (current != NULL)
    {
        if (current->addr == addr) break; 
        ++cnt; 
        prev = current; 
        current = current->next; 
    }
    if (current == NULL) return false; 
    prev->next = current->next; 
    delete current; 
    --this->count; 
    return true; 
} 
void Stack::pop_back(){
    bool test = this->removePos(this->count - 1); 
    return; 
}
int Stack::getPosInStack(const int& addr) const {
    StackNode* list = this->head; 
    int cnt  = 0; 
    while (list){
        if (list->addr == addr) return cnt;
        ++cnt; 
        list = list->next;  
    }
    return -1; 
}

// void BST::prettyPrintTree(Node* node, string prefix, bool isLeft) {
//     if (node == nullptr) {
//         cout << "Empty tree";
//         return;
//     }

//     if(node->right) {
//         prettyPrintTree(node->right, prefix + (isLeft ? "│   " : "    "), false);
//     }

//     cout << prefix + (isLeft ? "└── " : "┌── ") + to_string(node->addrInCache.getAddr()) + "\n"; 

//     if (node->left) {
//         prettyPrintTree(node->left, prefix + (isLeft ? "    " : "│   "), true);
//     }
// }