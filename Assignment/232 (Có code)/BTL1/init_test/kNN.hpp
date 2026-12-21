#include "main.hpp"

/* TODO: Please design your data structure carefully so that you can work with the given dataset
 *       in this assignment. The below structures are just some suggestions.
 */

template<typename T>
class List {
public:
    virtual ~List() = default;
    virtual void push_back(T value) = 0;
    virtual void push_front(T value) = 0;
    virtual void insert(int index, T value) = 0;
    virtual void remove(int index) = 0;
    virtual T& get(int index) const = 0;
    virtual int length() const = 0 ;
    virtual void clear() = 0;
    virtual void print() const = 0;
    virtual void reverse() = 0;
};


template<typename T>
struct DLNode {
    T data;
    DLNode* next = nullptr;
    DLNode* prev = nullptr;
};

template<typename T>
class DLList : public List<T> {
private:
    DLNode<T>* head;
    DLNode<T>* tail;
    int size;
    string delim;

public:
    DLList(std::string delim = " ");
    ~DLList();

    void push_back(T value);
    void push_front(T value);

    void insert(int index, T value);
    void remove(int index);
    void clear();
    void reverse();

    T& get(int index) const;
    void set(int index, T value);

    DLNode<T>* getNode(int index) const;
    DLList<T>* extract(int start = 0, int end = -1) const;

    int length() const;
    void print() const;

    // **Iterator class definition**
    class Iterator {
    public:
        // Default constructor: points to nullptr (end iterator)
        Iterator() : current(nullptr) {}

        // Constructor: initializes with a specific node
        Iterator(DLNode<T>* node) : current(node) {}

        // Dereference operator: returns the data at the current node
        // T& operator*() const {
        //     if (!current) {
        //         throw std::out_of_range("Iterator dereferenced at end");
        //     }
        //     return current->data;
        // }

        DLNode<T>* operator*() const {
            if (!current) {
                throw std::out_of_range("Iterator dereferenced at end");
            }
            return current;
        }

        // Pre-increment operator: moves to the next node and returns *this
        Iterator& operator++() {
            if (current) {
                current = current->next;
            }
            return *this;
        }

        // Post-increment operator: returns a copy of *this before increment and moves
        Iterator operator++(int) {
            Iterator temp = *this;
            ++(*this);
            return temp;
        }

        // Equality comparison: checks if two iterators point to the same node
        bool operator==(const Iterator& other) const {
            return current == other.current;
        }

        // Inequality comparison: opposite of operator==
        bool operator!=(const Iterator& other) const {
            return !(*this == other);
        }

    private:
        DLNode<T>* current;
    };

    // **begin() and end() methods to return iterators**
    Iterator begin() const { return Iterator(head); }
    Iterator end() const { return Iterator(nullptr); } // End iterator points to nullptr
};


class Dataset {
private:
    //You may need to define more
    DLList<std::string>* cols;
    DLList<DLList<int>*>* data;
public:
    Dataset();
    ~Dataset();

    Dataset(const Dataset& otherDataset);
    Dataset& operator=(const Dataset& otherDataset);

    bool loadFromCSV(const char* fileName);

    void print() const;
    void columns() const;
    void printHead(int nRows = 5, int nCols = 5) const;
    void printTail(int nRows = 5, int nCols = 5) const;

    void getShape(int& nRows, int& nCols) const;
    DLList<DLList<int>*>* getData() const;

    bool drop(int axis = 0, int index = 0, std::string columns = "");
    Dataset extract(int startRow = 0, int endRow = -1, int startCol = 0, int endCol = -1) const;

};


class kNN {
private:
    int k;
    //You may need to define more
    Dataset X_train;
    Dataset y_train;
public:
    kNN(int k = 5);
    void fit(const Dataset& X_train, const Dataset& y_train);
    Dataset predict(const Dataset& X_test);
    double score(const Dataset& y_test, const Dataset& y_pred);
};


void train_test_split(Dataset& X, Dataset& y, double test_size,
                        Dataset& X_train, Dataset& X_test, Dataset& y_train, Dataset& y_test);

// Please add more or modify as needed

double euclidean_distance(DLList<int>& a, DLList<int>& b);
