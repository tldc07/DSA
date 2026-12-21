#include "Dataset.hpp"
#include "main.hpp"

/* TODO: Please design your data structure carefully so that you can work with the given dataset
 *       in this assignment. The below structures are just some suggestions.
 */

class kDTreeNode
{
	friend class kDTree;

private:
	int index;
	kDTreeNode *left;
	kDTreeNode *right;
	kDTreeNode *parent;

	vector<int> data;

public:
	kDTreeNode(const vector<int> data, kDTreeNode *const left = nullptr, kDTreeNode *const right = nullptr);
	kDTreeNode(const vector<vector<int>> &pointList, const int &k, const int &depth = 0);
	kDTreeNode(const vector<pair<int, vector<int>>> &pointList, const int &k, const int &depth = 0);
	kDTreeNode(const kDTreeNode &other);

	~kDTreeNode();

	void insert(const vector<int> &point, const int &k, const int &depth = 0);
	void remove(const vector<int> &point, const int &k, const int &depth = 0);

	kDTreeNode *min(kDTreeNode *const a, kDTreeNode *const b, const int &axis);

	kDTreeNode *search(const vector<int> &point, const int &k, const int &depth = 0);
	kDTreeNode *searchMin(const int &axis, const int &k, const int &depth = 0);

	void inorderTraversal() const;
	void preorderTraversal() const;
	void postorderTraversal() const;

	int getIdx() const;
	int height() const;
	int nodeCount() const;
	int leafCount() const;

	void nearestNeighbour(const vector<int> &target, kDTreeNode *&best, const int &k, const int &depth = 0);
	void nearestNeighbour(const vector<int> &target, kDTreeNode *&best, vector<kDTreeNode *> &ignore, const int &k, const int &depth = 0);

	friend ostream &operator<<(ostream &os, const kDTreeNode &node);
};

class kDTree
{
private:
	int k;
	kDTreeNode *root;

public:
	kDTree(int k = 2);
	kDTree(const kDTree &other);
	~kDTree();

	void insert(const vector<int> &point);
	void remove(const vector<int> &point);
	bool search(const vector<int> &point);

	void inorderTraversal() const;
	void preorderTraversal() const;
	void postorderTraversal() const;

	int height() const;
	int nodeCount() const;
	int leafCount() const;

	void buildTree(const vector<vector<int>> &pointList);
	void buildTree(const vector<pair<int, vector<int>>> &pointList);
	void nearestNeighbour(const vector<int> &target, kDTreeNode *&best);
	void kNearestNeighbour(const vector<int> &target, int k, vector<kDTreeNode *> &bestList);

	const kDTree &operator=(const kDTree &other);
};

class kNN
{
private:
	int k;
	Dataset X_train;
	Dataset y_train;

public:
	kNN(int k = 5);
	void fit(const Dataset &X_train, const Dataset &y_train);
	Dataset predict(const Dataset &X_test);
	double score(const Dataset &y_test, const Dataset &y_pred);
};

// Please add more or modify as needed
