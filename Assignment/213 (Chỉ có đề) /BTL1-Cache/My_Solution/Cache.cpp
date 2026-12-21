#include "Cache.h"
#ifdef _DEBUG
#define NEW_DBG new( _NORMAL_BLOCK , __FILE__ , __LINE__ )
// Replace _NORMAL_BLOCK with _CLIENT_BLOCK if you want the
// allocations to be of _CLIENT_BLOCK type
#else
#define NEW_DBG new
#endif
Data* Cache::read(int addr) {
    PositionOfAddr result = this->myTree.search(addr);
    if (result.pos == -1) return NULL; 
    return arr[result.pos]->data; 
    // for (int i = 0; i < this->p; ++i){
    //     if (this->arr[i]->addr == addr) return arr[i]->data;
    // }
    // return NULL; 
}
Elem* Cache::put(int addr, Data* cont) {
    PositionOfAddr result = this->myTree.search(addr);
    if (result.pos != -1){
        // int i; 
        // for (i = 0; i < this->p; ++i){
        //     if (arr[i]->addr == addr) break; 
        // }

        delete arr[result.pos]->data;
        arr[result.pos]->data = cont;
        arr[result.pos]->sync = true;
        return NULL;
    }
   if (this->p == MAXSIZE){       
    PositionOfAddr addToDel; 

   if (addr % 2 == 1) {
    addToDel =  this->addOrder.back(); 
    this->addOrder.pop_back();
   } 
   else {
    addToDel =  this->addOrder.front(); 
    this->addOrder.pop_front();
    }  
    this->myTree.remove(addToDel.addr); 

    addToDel.addr = addr; 

    this->addOrder.push_back(addToDel);

    this->myTree.insert(addToDel); 
    
    Elem* removed = NEW_DBG  Elem(
        this->arr[addToDel.pos]->addr,
        this->arr[addToDel.pos]->data,
        this->arr[addToDel.pos]->sync
    ); 

    this->arr[addToDel.pos]->addr = addr; 
//    delete this->arr[addToDel.pos]->data; 
    this->arr[addToDel.pos]->data = cont;
    this->arr[addToDel.pos]->sync = true;

    return removed;
   }
    PositionOfAddr newPos(addr,this->p); 
    this->addOrder.push_back(newPos); 
    this->myTree.insert(newPos);
    this->arr[this->p]->addr = addr;
    this->arr[this->p]->data = cont;
    this->arr[this->p]->sync = true; 
   /// this->myTree.insert(addr,cont,true); 
    ++this->p; 
    return NULL;
}
Elem* Cache::write(int addr, Data* cont) {
    PositionOfAddr res = this->myTree.search(addr); 
    if (res.pos != -1){
        // int i; 
        // for (i = 0; i < this->p; ++i){
        //     if (arr[i]->addr == addr) break; 
        // }
        delete arr[res.pos]->data;
        arr[res.pos]->data = cont;
        arr[res.pos]->sync = false; 
        return NULL; 
    }
    if (this->p == MAXSIZE){       
    PositionOfAddr addToDel; 
   if (addr % 2 == 1) {
    addToDel =  this->addOrder.back(); 
    this->addOrder.pop_back();
   } 
   else {
   addToDel =  this->addOrder.front(); 
    this->addOrder.pop_front();
    }  
    this->myTree.remove(addToDel.addr);
    
    addToDel.addr = addr; 
    
    this->addOrder.push_back(addToDel);

    this->myTree.insert(addToDel); 

    Elem* removed = NEW_DBG  Elem(
        this->arr[addToDel.pos]->addr,
        this->arr[addToDel.pos]->data,
        this->arr[addToDel.pos]->sync
    );

    this->arr[addToDel.pos]->addr = addr; 
    //delete this->arr[addToDel.pos]->data; 
    this->arr[addToDel.pos]->data = cont;
    this->arr[addToDel.pos]->sync = false;
    return removed;
   }
    PositionOfAddr newPos(addr,this->p); 
    
    this->addOrder.push_back(newPos); 
    
    this->myTree.insert(newPos); 

    this->arr[this->p]->addr = addr; 
    this->arr[this->p]->data = cont;
    this->arr[this->p]->sync = false;
   // myTree.insert(addr,cont,false);
    ++this->p; 
    return NULL;
}
void Cache::print() {
    std::list<PositionOfAddr>::reverse_iterator it; 
    //cout << this->p << "\n"; 
    for (it = addOrder.rbegin(); it != addOrder.rend(); ++it){
        arr[it->pos]->print(); 
    }
} 
void Cache::preOrder() {
    vector<int> listIndex; 
	myTree.traverse("preOrder",listIndex); 
    for (int i : listIndex){
        arr[i]->print(); 
    }
}
void Cache::inOrder() {
    vector<int> listIndex; 
    myTree.traverse("inOrder",listIndex); 
    for (int i : listIndex){
        arr[i]->print(); 
    }
}
////////////////////////////////////////BINARY SEARCH TREE////////////////////////////////////////
void BST::insert(const PositionOfAddr& AddrToSave){
    this->root = this->insertNode(this->root,AddrToSave); 
}
void BST::remove(const int& addrToDel){
    this->root = this->removeNode(this->root,addrToDel);
}
PositionOfAddr BST::search(const int& addrToFind){
    PositionOfAddr temp(addrToFind,-1); 
    if (root == NULL) return temp;
    Node* ptr = this->root;
    while (ptr != NULL){
        if (ptr->data.addr > addrToFind) ptr = ptr->left; 
        else if (ptr->data.addr < addrToFind) ptr = ptr->right;
        else return ptr->data; 
    }
    return temp; 
}

Node* BST::deleteMin(Node* root) {
    if (root->left == NULL) // Found min
        return root->right;
//    else { // Continue left
        root->left = deleteMin(root->left);
        return root;
//}
}
Node* BST::successor(Node* root){
    root = root->right; 
    while (root->left != nullptr) 
        root = root->left;
    return root;
}

Node* BST::insertNode(Node* root, const PositionOfAddr& AddrToSave){
    if (root == NULL) return (NEW_DBG  Node(AddrToSave));
    if (root->data.addr < AddrToSave.addr) root->right = insertNode(root->right,AddrToSave); 
    else root->left = insertNode(root->left,AddrToSave);
    return root; 
}

Node* BST::removeNode(Node* root, const int& addrToDel){
    if (root == NULL) return root; 
    if (addrToDel < root->data.addr) root->left = removeNode(root->left,addrToDel); 
    else if (addrToDel > root->data.addr) root->right = removeNode(root->right,addrToDel); 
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
        root->data = tmp->data; //
        root->right = deleteMin(root->right); 
        delete tmp; 
        }
    }
    return root; 
}
void BST::inOrder(Node *root,vector<int>& listIndex){
    if (root == NULL) return;
    this->inOrder(root->left,listIndex);
    listIndex.push_back(root->data.pos); 
    this->inOrder(root->right,listIndex);
}
void BST::preOrder(Node *root,vector<int>& listIndex){
    if (root == NULL) return;
    listIndex.push_back(root->data.pos); 
    this->preOrder(root->left,listIndex);
    this->preOrder(root->right,listIndex);
}
void BST::erase(Node *root){
    if (root == NULL) return;
    erase(root->left);
    erase(root->right);
    cout << "here\n";
    delete root; 
}
void BST::traverse(string command,vector<int>& listIndex){
    if (command.compare("inOrder") == 0){
            this->inOrder(root,listIndex);
            return; 
        } 
    if (command.compare("preOrder") == 0){
        this->preOrder(root,listIndex); 
        return; 
    }
    // if (command.compare("tree") == 0){
    //     this->prettyPrintTree(root,"",true); 
    // }
}

// void BST::prettyPrintTree(Node* node, string prefix, bool isLeft) {
//     if (node == nullptr) {
//         cout << "Empty tree";
//         return;
//     }

//     if(node->right) {
//         prettyPrintTree(node->right, prefix + (isLeft ? "│   " : "    "), false);
//     }

//     cout << prefix + (isLeft ? "└── " : "┌── ") + to_string(node->data.addr) + "\n"; 

//     if (node->left) {
//         prettyPrintTree(node->left, prefix + (isLeft ? "    " : "│   "), true);
//     }
// }

// PositionOfAddr BST::predecessor(Node* root){
//    root = root->left; 
//    while (root->right != nullptr)
//         root = root->right; 
//     return root->data; 
// }

