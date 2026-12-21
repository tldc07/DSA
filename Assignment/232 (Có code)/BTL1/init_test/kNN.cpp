#include "kNN.hpp"

/* TODO: You can implement methods, functions that support your data structures here.
 * */

template<typename T>
DLList<T>::DLList(std::string delim) {
    this->head = nullptr;
    this->tail = nullptr;
    this->size = 0;
    this->delim = delim;
}

template<typename T>
DLList<T>::~DLList() {
    clear();
}

template<typename T>
void DLList<T>::push_back(T value) {
    return insert(this->size, value);
}

template<typename T>
void DLList<T>::push_front(T value) {
    return insert(0, value);
}

template<typename T>
void DLList<T>::insert(int index, T value) {
    if (index < 0 || index > this->size) return;

    DLNode<T>* newNode = new DLNode<T>();
    newNode->data = value;

    if (size == 0) {
        head = newNode;
        tail = newNode;
    }
    else if (index == 0) {
        newNode->next = head;
        head->prev = newNode;
        head = newNode;
    }
    else if (index == size){
        tail->next = newNode;
        newNode->prev = tail;
        tail = newNode;
    }
    else {
        DLNode<T>* current = getNode(index);
        newNode->next = current;
        newNode->prev = current->prev;
        current->prev->next = newNode;
        current->prev = newNode;
    }

    ++this->size;
}

template<typename T>
void DLList<T>::remove(int index) {
    DLNode<T>* delNode = getNode(index);

    if (delNode == nullptr) return;

    if (delNode != this->head) delNode->prev->next = delNode->next;
    if (delNode != this->tail) delNode->next->prev = delNode->prev;

    if (delNode == this->head) this->head = delNode->next;
    if (delNode == this->tail) this->tail = delNode->prev;

    delete delNode;
    --this->size;
}

template<typename T>
void DLList<T>::clear() {
    while (this->size > 0) remove(0);
}

template<typename T>
void DLList<T>::reverse() {
    for (DLNode<T>* current = this->head; current != nullptr; current = current->prev) std::swap(current->next, current->prev);
    std::swap(this->head, this->tail);
}

template<typename T>
T& DLList<T>::get(int index) const {
    if (index < 0 || index >= this->size) throw std::out_of_range("get(): Out of range");
    return this->getNode(index)->data;
}

template<typename T>
void DLList<T>::set(int index, T value) {
    if (index < 0 || index >= this->size) return;
    this->getNode(index)->data = value;
}

template<typename T>
DLNode<T>* DLList<T>::getNode(int index) const {
    if (index < 0 || index >= this->size) return nullptr;

    if (index <= this->size / 2) {
        DLNode<T>* current = this->head;
        for (int i = 0; i < index; ++i) current = current->next;
        return current;
    } else {
        DLNode<T>* current = this->tail;
        for (int i = size - 1; i > index; --i) current = current->prev;
        return current;
    }
}

template<typename T>
DLList<T>* DLList<T>::extract(int start, int end) const {
    if (end == -1) end = this->size - 1;

    DLList<T>* newList = new DLList<T>(this->delim);

    if (start < 0 || start >= this->size || end < 0 || end >= this->size || start > end) return newList;

    DLNode<T>* idxNode = this->getNode(start);
    for (int index = start; index <= end; ++index) {
        newList->push_back(idxNode->data);
        idxNode = idxNode->next;
    }

    return newList;
}

template<typename T>
int DLList<T>::length() const {
    return this->size;
}

template<>
void DLList<DLList<int>*>::print() const {
    if (this->size == 0) return;

    for (DLNode<DLList<int>*>* current = this->head; current != this->tail; current = current->next) {
        current->data->print();
        std::cout << this->delim;
    }
    this->tail->data->print();
    std::cout << std::flush;
}

template<typename T>
void DLList<T>::print() const {
    if (this->size == 0) return;

    for (DLNode<T>* current = this->head; current != this->tail; current = current->next) {
        std::cout << current->data << this->delim;
    }
    std::cout << this->tail->data << std::flush;
}


Dataset::Dataset() {
    this->cols = new DLList<std::string>(" ");
    this->data = new DLList<DLList<int>*>("\n");
}

Dataset::~Dataset() {
    delete this->cols;
    delete this->data;
}

Dataset::Dataset(const Dataset& otherDataset) {
    if (this != &otherDataset) {
        this->cols = otherDataset.cols->extract();
        this->data = otherDataset.data->extract();
    }
}

bool Dataset::loadFromCSV(const char* fileName) {
    std::ifstream file(fileName);
    if (!file.is_open()) return false;

    delete this->cols;
    delete this->data;

    this->cols = new DLList<std::string>(" ");
    this->data = new DLList<DLList<int>*>("\n");

    std::string line, cell;

    if (std::getline(file, line)) {
        std::stringstream ss(line);
        while (std::getline(ss, cell, ',')) this->cols->push_back(cell);
    }

    while (std::getline(file, line)) {
        DLList<int>* row = new DLList<int>();
        std::stringstream ss(line);
        while (std::getline(ss, cell, ',')) row->push_back(std::stoi(cell));
        this->data->push_back(row);
    }

    file.close();

    return true;
}

Dataset& Dataset::operator=(const Dataset& otherDataset) {
    if (this != &otherDataset) {
        this->cols = otherDataset.cols->extract();
        this->data = otherDataset.data->extract();
    }
    return *this;
}

void Dataset::getShape(int& nRows, int& nCols) const {
    nCols = this->cols->length();
    nRows = this->data->length();
}

// Print the entire dataset
void Dataset::print() const {
    this->cols->print();
    std::cout << std::endl;
    this->data->print();
}

// Print the first `nRows` rows and `nCols` columns of the dataset
void Dataset::printHead(int nRows, int nCols) const {
    int sRows, sCols;
    this->getShape(sRows, sCols);

    if (nRows > sRows && nCols > sCols) return this->print();

    if (nRows > sRows) nRows = sRows;
    if (nCols > sCols) nCols = sCols;

    this->extract(0, nRows-1, 0, nCols-1).print();
}

// Print the last `nRows` rows and `nCols` columns of the dataset
void Dataset::printTail(int nRows, int nCols) const {
    int sRows, sCols;
    this->getShape(sRows, sCols);

    if (nRows > sRows && nCols > sCols) return this->print();

    if (nRows > sRows) nRows = sRows;
    if (nCols > sCols) nCols = sCols;

    this->extract(sRows - nRows, sRows - 1, sCols - nCols, sCols - 1).print();
}

// Print column names
void Dataset::columns() const {
    this->cols->print();
}

bool Dataset::drop(int axis, int index, std::string columns) {
    if (axis == 0) {
        if (index < 0 || index >= data->length()) return false;
        this->data->remove(index);
        return true;
    }

    if (axis == 1) {
        for (int colIndex = 0; colIndex < this->cols->length(); ++colIndex) {
            if (columns == this->cols->get(colIndex)) {
                this->cols->remove(colIndex);
                for (auto row : *this->data) row->data->remove(colIndex);
                return true;
            }
        }
    }

    return false;
}

Dataset Dataset::extract(int startRow, int endRow, int startCol, int endCol) const {
    Dataset result;

    delete result.cols;
    delete result.data;

    if (endRow == -1) {
        endRow = this->data->length() - 1;
    }

    if (endCol == -1) {
        endCol = this->data->get(0)->length() - 1;
    }

    result.cols = this->cols->extract(startCol, endCol);

    result.data = this->data->extract(startRow, endRow);
    for (auto row : *result.data) row->data = row->data->extract(startCol, endCol);

    return result;
}

DLList<DLList<int>*>* Dataset::getData() const {
    return this->data;
}


kNN::kNN(int k) {
    this->k = k;
}

void kNN::fit(const Dataset& X_train, const Dataset& y_train) {
    this->X_train = X_train;
    this->y_train = y_train;
}

void sort(std::pair<int, double>* arr, int n) {
    for (int i = 0; i < n - 1; ++i) {
        for (int j = i + 1; j < n; ++j) {
            if (arr[i].second > arr[j].second) {
                std::swap(arr[i], arr[j]);
            }
        }
    }
}

Dataset kNN::predict(const Dataset& X_test) {
    Dataset y_pred = this->y_train.extract(-1, 0, 0, -1);

    for (auto test_img : *X_test.getData()) {

        std::pair<int, double>* knearest = new std::pair<int, double>[this->k];
        std::fill(knearest, knearest + this->k, std::make_pair(-1, __DBL_MAX__));

        int idx = 0;
        for (auto train_img : *X_train.getData()) {
            double distance = euclidean_distance(*test_img->data, *train_img->data);

            if (knearest[this->k - 1].first == -1 || distance < knearest[this->k - 1].second) {
                knearest[this->k - 1] = std::make_pair(idx, distance);
                sort(knearest, this->k);
            }

            ++idx;
        }

        int counts[10] = {0};
        for (int i = 0; i < this->k; ++i) ++counts[y_train.getData()->get(knearest[i].first)->get(0)];

        int maxCount = 0, maxIdx = 0;
        for (int i = 0; i < 10; ++i) {
            if (counts[i] > maxCount) {
                maxCount = counts[i];
                maxIdx = i;
            }
        }

        y_pred.getData()->push_back(new DLList<int>());
        y_pred.getData()->get(y_pred.getData()->length() - 1)->push_back(maxIdx);

        delete[] knearest;
    }

    return y_pred;
}

double kNN::score(const Dataset& y_test, const Dataset& y_pred) {
    int nRows = y_test.getData()->length();

    DLNode<DLList<int>*>* y_test_idx = y_test.getData()->getNode(0);
    DLNode<DLList<int>*>* y_pred_idx = y_pred.getData()->getNode(0);

    int correct = 0;
    while (y_test_idx != nullptr && y_pred_idx != nullptr) {
        if (y_test_idx->data->get(0) == y_pred_idx->data->get(0)) ++correct;
        y_test_idx = y_test_idx->next;
        y_pred_idx = y_pred_idx->next;
    }

    return (double)correct / nRows;
}


void train_test_split(
    Dataset& X, Dataset& y, double test_size,
    Dataset& X_train, Dataset& X_test, Dataset& y_train, Dataset& y_test
) {
    int nRowsX, nColsX, nRowsY, nColsY;
    X.getShape(nRowsX, nColsX);
    y.getShape(nRowsY, nColsY);

    X_train = X.extract(0, (int)std::floor(nRowsX * (1 - test_size)) - 1);
    y_train = y.extract(0, (int)std::floor(nRowsY * (1 - test_size)) - 1);
    X_test = X.extract((int)std::floor(nRowsX * (1 - test_size)), -1);
    y_test = y.extract((int)std::floor(nRowsY * (1 - test_size)), -1);
}

double euclidean_distance(DLList<int>& x1, DLList<int>& x2) {
    double distance = 0;

    if (x1.length() != x2.length()) {
        throw std::invalid_argument("euclidean_distance(): x1 and x2 must have the same length");
    }

    DLNode<int>* i1 = x1.getNode(0);
    DLNode<int>* i2 = x2.getNode(0);
    for ( ; i1 != nullptr && i2 != nullptr; i1 = i1->next, i2 = i2->next) {
        distance += std::pow(i1->data - i2->data, 2);
    }

    return std::sqrt(distance);
}
