#include "kDTree.hpp"

/* TODO: You can implement methods, functions that support your data structures here.
 * */

void mergesort(vector<vector<int>> &pointList, const int &axis)
{
	if (pointList.size() <= 1)
		return;

	const size_t pivot = pointList.size() / 2;
	vector<vector<int>> left(pointList.begin(), pointList.begin() + pivot);
	vector<vector<int>> right(pointList.begin() + pivot, pointList.end());

	mergesort(left, axis);
	mergesort(right, axis);

	size_t lidx = 0, ridx = 0, idx = 0;

	while (lidx < left.size() && ridx < right.size())
		pointList[idx++] = left[lidx][axis] <= right[ridx][axis] ? left[lidx++] : right[ridx++];

	while (lidx < left.size())
		pointList[idx++] = left[lidx++];

	while (ridx < right.size())
		pointList[idx++] = right[ridx++];
}

void mergesort(vector<pair<int, vector<int>>> &pointList, const int &axis)
{
	if (pointList.size() <= 1)
		return;

	const size_t pivot = pointList.size() / 2;
	vector<pair<int, vector<int>>> left(pointList.begin(), pointList.begin() + pivot);
	vector<pair<int, vector<int>>> right(pointList.begin() + pivot, pointList.end());

	mergesort(left, axis);
	mergesort(right, axis);

	size_t lidx = 0, ridx = 0, idx = 0;

	while (lidx < left.size() && ridx < right.size())
		pointList[idx++] = left[lidx].second[axis] < right[ridx].second[axis] ? left[lidx++] : right[ridx++];

	while (lidx < left.size())
		pointList[idx++] = left[lidx++];

	while (ridx < right.size())
		pointList[idx++] = right[ridx++];
}

double euclidean_distance(const vector<int> &v1, const vector<int> &v2)
{
	if (v1.size() != v2.size())
		throw std::invalid_argument("euclidean_distance(): two vectors must have the same length");

	double distance = 0;
	for (size_t idx = 0, len = v1.size(); idx < len; ++idx)
		distance += std::pow(v1[idx] - v2[idx], 2);
	distance = std::sqrt(distance);

	return distance;
}

vector<vector<int>> list2vector(const list<list<int>> &data)
{
	vector<vector<int>> result;

	for (auto row : data)
	{
		vector<int> temp(row.begin(), row.end());
		result.push_back(temp);
	}

	return result;
}

vector<pair<int, vector<int>>> list2pair(const list<list<int>> &data)
{
	vector<pair<int, vector<int>>> result;

	int idx = 0;
	for (auto row : data)
	{
		vector<int> temp(row.begin(), row.end());
		result.push_back({idx, vector<int>(temp.begin() + 1, temp.end())});
		++idx;
	}

	return result;
}

//

kDTreeNode::kDTreeNode(const vector<int> data, kDTreeNode *const left, kDTreeNode *const right)
{
	this->data = data;

	this->left   = left;
	this->right  = right;
	this->parent = nullptr;
}

kDTreeNode::kDTreeNode(const vector<vector<int>> &pointList, const int &k, const int &depth)
{
	this->left   = nullptr;
	this->right  = nullptr;
	this->parent = nullptr;

	if (pointList.size() == 1)
	{
		this->data = pointList[0];
		return;
	}

	vector<vector<int>> sortedPointList(pointList);
	mergesort(sortedPointList, depth);

	const size_t pivot = (sortedPointList.size() - 1) / 2;
	this->data         = sortedPointList[pivot];

	vector<vector<int>> leftPointList(sortedPointList.begin(), sortedPointList.begin() + pivot);
	vector<vector<int>> rightPointList(sortedPointList.begin() + pivot + 1, sortedPointList.end());

	if (leftPointList.size() > 0)
	{
		this->left         = new kDTreeNode(leftPointList, k, (depth + 1) % k);
		this->left->parent = this;
	}

	if (rightPointList.size() > 0)
	{
		this->right         = new kDTreeNode(rightPointList, k, (depth + 1) % k);
		this->right->parent = this;
	}
}

kDTreeNode::kDTreeNode(const vector<pair<int, vector<int>>> &pointList, const int &k, const int &depth)
{
	this->left   = nullptr;
	this->right  = nullptr;
	this->parent = nullptr;

	if (pointList.size() == 1)
	{
		this->index = pointList[0].first;
		this->data  = pointList[0].second;

		return;
	}

	vector<pair<int, vector<int>>> sortedPointList(pointList);
	mergesort(sortedPointList, depth);

	const size_t pivot = (sortedPointList.size() - 1) / 2;
	this->index        = sortedPointList[pivot].first;
	this->data         = sortedPointList[pivot].second;

	vector<pair<int, vector<int>>> leftPointList(sortedPointList.begin(), sortedPointList.begin() + pivot);
	vector<pair<int, vector<int>>> rightPointList(sortedPointList.begin() + pivot + 1, sortedPointList.end());

	if (leftPointList.size() > 0)
	{
		this->left         = new kDTreeNode(leftPointList, k, (depth + 1) % k);
		this->left->parent = this;
	}

	if (rightPointList.size() > 0)
	{
		this->right         = new kDTreeNode(rightPointList, k, (depth + 1) % k);
		this->right->parent = this;
	}
}

kDTreeNode::kDTreeNode(const kDTreeNode &other)
{
	if (other.left != nullptr)
		this->left = new kDTreeNode(*other.left);

	if (other.right != nullptr)
		this->right = new kDTreeNode(*other.right);

	this->parent = nullptr;

	this->data = other.data;
}

kDTreeNode::~kDTreeNode()
{
	if (this->left != nullptr)
		delete left;
	if (this->right != nullptr)
		delete right;
}

void kDTreeNode::insert(const vector<int> &point, const int &k, const int &depth)
{
	if (point[depth] < this->data[depth])
	{
		if (this->left == nullptr)
		{
			this->left         = new kDTreeNode(point);
			this->left->parent = this;
		}
		else
		{
			this->left->insert(point, k, (depth + 1) % k);
		}
	}
	else
	{
		if (this->right == nullptr)
		{
			this->right         = new kDTreeNode(point);
			this->right->parent = this;
		}
		else
		{
			this->right->insert(point, k, (depth + 1) % k);
		}
	}
}

void kDTreeNode::remove(const vector<int> &point, const int &k, const int &depth)
{
	if (this->data != point)
	{
		if (point[depth] < this->data[depth])
			if (this->left != nullptr)
				return this->left->remove(point, k, (depth + 1) % k);

		if (point[depth] >= this->data[depth])
			if (this->right != nullptr)
				return this->right->remove(point, k, (depth + 1) % k);

		return;
	}

	if (this->right != nullptr)
	{
		kDTreeNode *minNode = this->right->searchMin(depth, k, (depth + 1) % k);
		this->data          = minNode->data;

		return minNode->remove(minNode->data, k, (depth + 1) % k);
	}

	if (this->left != nullptr)
	{
		kDTreeNode *minNode = this->left->searchMin(depth, k, (depth + 1) % k);
		this->data          = minNode->data;

		this->right = this->left;
		this->left  = nullptr;

		return minNode->remove(minNode->data, k, (depth + 1) % k);
	}

	if (this->parent != nullptr)
	{
		if (this->parent->left == this)
			this->parent->left = nullptr;
		if (this->parent->right == this)
			this->parent->right = nullptr;
	}

	delete this;
}

kDTreeNode *kDTreeNode::min(kDTreeNode *const a, kDTreeNode *const b, const int &axis)
{
	return (a->data[axis] < b->data[axis]) ? a : b;
}

kDTreeNode *kDTreeNode::search(const vector<int> &point, const int &k, const int &depth)
{
	if (this->data == point)
		return this;

	if (point[depth] < this->data[depth])
	{
		if (this->left != nullptr)
			return this->left->search(point, k, (depth + 1) % k);
	}
	else
	{
		if (this->right != nullptr)
			return this->right->search(point, k, (depth + 1) % k);
	}

	return nullptr;
}

kDTreeNode *kDTreeNode::searchMin(const int &axis, const int &k, const int &depth)
{
	if (depth != axis)
	{
		kDTreeNode *lmin, *rmin;

		if (this->left != nullptr)
			lmin = this->left->searchMin(axis, k, (depth + 1) % k);
		else
			lmin = this;

		if (this->right != nullptr)
			rmin = this->right->searchMin(axis, k, (depth + 1) % k);
		else
			rmin = this;

		return min(this, min(lmin, rmin, axis), axis);
	}
	else
	{
		kDTreeNode *lmin;

		if (this->left != nullptr)
			lmin = this->left->searchMin(axis, k, (depth + 1) % k);
		else
			lmin = this;

		return min(this, lmin, axis);
	}
}

void kDTreeNode::inorderTraversal() const
{
	if (this->left != nullptr)
	{
		this->left->inorderTraversal();
		cout << " " << flush;
	}

	cout << *this << flush;

	if (this->right != nullptr)
	{
		cout << " " << flush;
		this->right->inorderTraversal();
	}
}

void kDTreeNode::preorderTraversal() const
{
	cout << *this << flush;

	if (this->left != nullptr)
	{
		cout << " " << flush;
		this->left->preorderTraversal();
	}

	if (this->right != nullptr)
	{
		cout << " " << flush;
		this->right->preorderTraversal();
	}
}

void kDTreeNode::postorderTraversal() const
{
	if (this->left != nullptr)
	{
		this->left->postorderTraversal();
		cout << " " << flush;
	}

	if (this->right != nullptr)
	{
		this->right->postorderTraversal();
		cout << " " << flush;
	}

	cout << *this << flush;
}

int kDTreeNode::getIdx() const
{
	return this->index;
}

int kDTreeNode::height() const
{
	int leftHeight  = (this->left != nullptr) ? this->left->height() : 0;
	int rightHeight = (this->right != nullptr) ? this->right->height() : 0;

	return 1 + std::max(leftHeight, rightHeight);
}

int kDTreeNode::nodeCount() const
{
	int leftCount  = (this->left != nullptr) ? this->left->nodeCount() : 0;
	int rightCount = (this->right != nullptr) ? this->right->nodeCount() : 0;

	return 1 + leftCount + rightCount;
}

int kDTreeNode::leafCount() const
{
	if (this->left == nullptr && this->right == nullptr)
		return 1;

	int leftCount  = (this->left != nullptr) ? this->left->leafCount() : 0;
	int rightCount = (this->right != nullptr) ? this->right->leafCount() : 0;

	return leftCount + rightCount;
}

void kDTreeNode::nearestNeighbour(const vector<int> &target, kDTreeNode *&best, const int &k, const int &depth)
{
	if (target[depth] < this->data[depth])
	{
		if (this->left != nullptr)
			this->left->nearestNeighbour(target, best, k, (depth + 1) % k);

		if (best != nullptr)
			if (abs(this->data[depth] - target[depth]) < euclidean_distance(best->data, target))
				if (this->right != nullptr)
					this->right->nearestNeighbour(target, best, k, (depth + 1) % k);
	}
	else
	{
		if (this->right != nullptr)
			this->right->nearestNeighbour(target, best, k, (depth + 1) % k);

		if (best != nullptr)
			if (abs(this->data[depth] - target[depth]) < euclidean_distance(best->data, target))
				if (this->left != nullptr)
					this->left->nearestNeighbour(target, best, k, (depth + 1) % k);
	}

	if (best == nullptr || euclidean_distance(this->data, target) < euclidean_distance(best->data, target))
		best = this;
}

void kDTreeNode::nearestNeighbour(
	const vector<int> &target,
	kDTreeNode *&best,
	vector<kDTreeNode *> &ignore,
	const int &k,
	const int &depth
)
{
	if (target[depth] < this->data[depth])
	{
		if (this->left != nullptr)
			this->left->nearestNeighbour(target, best, ignore, k, (depth + 1) % k);

		if (best != nullptr)
			if (abs(this->data[depth] - target[depth]) < euclidean_distance(best->data, target))
				if (this->right != nullptr)
					this->right->nearestNeighbour(target, best, ignore, k, (depth + 1) % k);
	}
	else
	{
		if (this->right != nullptr)
			this->right->nearestNeighbour(target, best, ignore, k, (depth + 1) % k);

		if (best != nullptr)
			if (abs(this->data[depth] - target[depth]) < euclidean_distance(best->data, target))
				if (this->left != nullptr)
					this->left->nearestNeighbour(target, best, ignore, k, (depth + 1) % k);
	}

	if (best == nullptr || euclidean_distance(this->data, target) < euclidean_distance(best->data, target))
	{
		for (auto node : ignore)
			if (node == this)
				return;

		best = this;
	}
}

ostream &operator<<(ostream &os, const kDTreeNode &node)
{
	os << "(";

	for (size_t idx = 0, len = node.data.size(); idx < len; ++idx)
		os << node.data[idx] << (idx < len - 1 ? ", " : "");

	os << ")";

	return os;
}

//

kDTree::kDTree(int k)
{
	this->k    = k;
	this->root = nullptr;
}

kDTree::kDTree(const kDTree &other)
{
	this->k    = other.k;
	this->root = new kDTreeNode(*other.root);
}

kDTree::~kDTree()
{
	delete this->root;
}

void kDTree::insert(const vector<int> &point)
{
	if (this->root == nullptr)
	{
		this->root = new kDTreeNode(point);
	}
	else
	{
		this->root->insert(point, this->k);
	}
}

void kDTree::remove(const vector<int> &point)
{
	if (this->root != nullptr)
	{
		this->root->remove(point, this->k);
	}
}

bool kDTree::search(const vector<int> &point)
{
	return (this->root != nullptr && this->root->search(point, this->k) != nullptr);
}

void kDTree::inorderTraversal() const
{
	if (this->root != nullptr)
		this->root->inorderTraversal();
}

void kDTree::preorderTraversal() const
{
	if (this->root != nullptr)
		this->root->preorderTraversal();
}

void kDTree::postorderTraversal() const
{
	if (this->root != nullptr)
		this->root->postorderTraversal();
}

int kDTree::height() const
{
	return (this->root != nullptr) ? this->root->height() : 0;
}

int kDTree::nodeCount() const
{
	return (this->root != nullptr) ? this->root->nodeCount() : 0;
}

int kDTree::leafCount() const
{
	return (this->root != nullptr) ? this->root->leafCount() : 0;
}

void kDTree::buildTree(const vector<vector<int>> &pointList)
{
	if (this->root != nullptr)
		delete this->root;

	if (pointList.size() > 0)
		this->root = new kDTreeNode(pointList, this->k);
}

void kDTree::buildTree(const vector<pair<int, vector<int>>> &pointList)
{
	if (this->root != nullptr)
		delete this->root;

	if (pointList.size() > 0)
		this->root = new kDTreeNode(pointList, this->k);
}

void kDTree::nearestNeighbour(const vector<int> &target, kDTreeNode *&best)
{
	if (this->root == nullptr)
		return;

	this->root->nearestNeighbour(target, best, this->k);
}

void kDTree::kNearestNeighbour(const vector<int> &target, int k, vector<kDTreeNode *> &bestList)
{
	if (this->root == nullptr)
		return;

	vector<kDTreeNode *> ignoreList;
	for (int idx = 0; idx < k; ++idx)
	{
		kDTreeNode *nearest = nullptr;
		this->root->nearestNeighbour(target, nearest, ignoreList, this->k);
		bestList.push_back(nearest);
		ignoreList.push_back(nearest);
	}
}

const kDTree &kDTree::operator=(const kDTree &other)
{
	if (this == &other)
		return *this;

	delete this->root;

	this->k    = other.k;
	this->root = new kDTreeNode(*other.root);

	return *this;
}

//

kNN::kNN(int k)
{
	this->k = k;
}

void kNN::fit(const Dataset &X_train, const Dataset &y_train)
{
	this->X_train = X_train;
	this->y_train = y_train;
}

Dataset kNN::predict(const Dataset &X_test)
{
	Dataset y_pred;
	y_pred.columnName = y_train.columnName;

	vector<pair<int, vector<int>>> X_train_data = list2pair(X_train.data);
	vector<pair<int, vector<int>>> X_test_data  = list2pair(X_test.data);

	vector<vector<int>> y_train_data = list2vector(y_train.data);

	kDTree tree(static_cast<int>(X_train.columnName.size()));
	tree.buildTree(X_train_data);

	for (auto test_img : X_test_data)
	{
		vector<kDTreeNode *> nearest;
		tree.kNearestNeighbour(test_img.second, this->k, nearest);

		int counts[10] = {0};
		for (auto node : nearest)
			++counts[y_train_data[node->getIdx()][0]];

		int maxIdx = 0;
		for (int idx = 0; idx < 10; ++idx)
			if (counts[idx] > counts[maxIdx])
				maxIdx = idx;

		y_pred.data.push_back({maxIdx});
	}

	return y_pred;
}

double kNN::score(const Dataset &y_test, const Dataset &y_pred)
{
	if (y_test.data.size() != y_pred.data.size())
		throw std::invalid_argument("kNN::score(): y_test and y_pred must have the same length");

	vector<vector<int>> y_test_data = list2vector(y_test.data);
	vector<vector<int>> y_pred_data = list2vector(y_pred.data);

	int correct = 0;
	for (size_t idx = 0, len = y_test_data.size(); idx < len; ++idx)
		if (y_test_data[idx] == y_pred_data[idx])
			++correct;

	return static_cast<double>(correct) / static_cast<double>(y_test.data.size());
}
