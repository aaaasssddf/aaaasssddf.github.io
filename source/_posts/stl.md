---
title: C++ STL使用不完全指北
toc: true
date: 2026-12-20 12:32:01
imgcover: true
title_display: true
categories:
  - 算法分析与设计
tags:
  - 算法
  - C++
---
# 容器
使用前需要`#include`对应的容器
## vector
动态数组，最常用的容器之一。在图论也可以替代链表实现邻接表。
### 声明方式
```cpp
vector<int> a;
```
可以指定初始的长度和初始值：
```cpp
vector<int> b(5);    // 5 个 int，默认初始化为 0
vector<int> c(5, 7); // 5 个 int，全部初始化为 7
```
二维：
```cpp
vector<int> a[5];  //第一维固定为5，第二维可变长。
```
可以将容器里的类型设为vector以实现二维动态数组
```cpp
vector<vector<int>> graph(m, vector<int>(n, 0));
```
声明了一个m行n列的二维vector;
直接用下标访问：
```cpp
a[1]
```
或者使用at:
```cpp
a.at(1)
```
这种方法带有边界检查，更为安全。
多维访问时，最前面的下标选择最外层。
```cpp
vector<vector<int>> a(3, vector<int>(4, 0));
```
3行4列，而访问时的下标：
```cpp
a[行][列]
```
### 常用函数
```cpp
a.push_back(1) //在末尾插入元素，容量会自动增加1
a.pop_back() //删除末尾元素，容量会自动减少1

a.front() //返回第一个数据
a.back() //返回最后一个数据
a.capacity() //返回容量
a.size() //返回元素个数

a.empty() //返回bool，当前容器是否为空

a.begin() //返回首地址迭代器
a.end() //返回尾地址迭代器（最后一个元素的下一个位置）

a.insert(pos, x) //向容器插入元素，pos是迭代器

a.assign(begin, end) //用将两个迭代器之间的元素替换容器
a.assign(5, 0) //将容器内容替换为5个0

a.erase(pos) //删除指定元素，pos是迭代器
a.erase(left, right) //删除两个迭代器之间的元素[left, right)

a.resize(n) //调整数组大小为n
a.resize(n, v) //调整数组大小为n，默认值为v

a.clear() //清除所有元素
```
## stack
栈。先进后出的数据结构。
### 声明方式
```cpp
stack<int> a;
```
不支持下标访问。
### 常用函数
```cpp
a.push(1) //入栈
a.pop() //移除栈顶元素
a.top() //访问栈顶元素，不移除
a.empty() //是否为空
a.size() //元素个数
```

## queue
队。先进先出的数据结构。
### 声明方式
```cpp
queue<int> q;
```
不支持下标访问
### 常用函数
```cpp
q.front() //访问队首元素
q.back() //访问队尾元素
q.push(1) //队尾加入元素
q.pop() //删除队首元素
q.size()
q.empty()
```

## deque
双端队列。首尾均可插入/删除元素。
### 声明方式
```cpp
deque<int> q;
```
支持下标访问。
### 常用函数
```cpp
q.push_front(1) //队首插入元素
q.push_back(1) //队尾插入元素
q.front() //访问队首元素
q.back() //访问队尾元素
q.pop_front() //删除队首元素
q.pop_back() //删除队尾元素
q.erase(it) //用迭代器删除指定元素
q.erase(left, right) //删除[left, right)的元素
q.size()
q.empty()
q.clear()
```
## priority_queue
用堆实现的优先队列，优先级最大的始终在堆顶。在做哈夫曼树或者某些算法的堆优化时很有用。
### 声明方式
默认的大根堆，大的值在堆顶：
```cpp
priority_queue<int> q;
```
定义小根堆：
```cpp
priority_queue<int, vector<int>, greater<int>> q;
```
其中三个数据类型需要一致。vector是优先队列底层的容器。第三个参数使用`greater`表示数字小的优先级大，即小根堆；用`less`表示数字大的优先级大，即大根堆。

也可以自定义比较：
```cpp
struct cmp {
    bool operator()(const int x, const int y){
        return x > y;
    }
}

priority_queue<int, vector<int>, cmp> q;
```
可以换为其它数据类型或结构体实现自定义排序。这里的`operator`与`sort`的`cmp`方向是相反的。
### 常用函数
```cpp
q.top() //访问堆顶
q.pop() //删除堆顶
q.push(1) //加入元素，会自动堆化
q.size()
q.empty()
```
## map
映射。键值对，类似python的字典或者json。
map要求键是唯一的，且可排序。
### 声明方式
```cpp
map<string, string> mp;
```
添加元素：
```cpp
mp["a"] = "b"
```
或者使用`pair`:
```cpp
mp.insert(make_pair("a", "b"));
mp.insert(pair<string, string>("a", "b"));
```
或者：
```cpp
mp.insert({"a", "b"});
```
访问时也可以使用下标：
```cpp
cout << mp["a"] << "\n";
```
但是使用这种方式时，若该下标不存在，则会自动创建一个。
### 常用函数
```cpp
mp.find(key) //找到键为key的元素，返回迭代器，不存在时返回mp.end()

mp.erase(it) //用迭代器删除对应的对
mp.erase(left, right)
mp.erase(key) //删除键为key的对

mp.insert(make_pair("a", "b")) //插入，需要先构造对;如果键已存在，原值不会被更新
mp.count(key) //查找键为key的对的数量，存在返回1，不存在返回0

mp.begin()
mp.end()
mp.rbegin()
mp.rend() //这两个用于逆向遍历

mp.size()
mp.empty()
mp.clear()

mp.lower_bound(key) //返回键>=key的第一个元素的迭代器
mp.upper_bound(key) //返回键>key的第一个元素的迭代器
```
### 相关容器
类似的键值对容器：`unordered_map`内部是无序的，用哈希表实现。`multimap`允许一个`key`对应多个`value`。

特别地，`multimap`使用`find()`只会返回第一个匹配的，要找出所有的需要用`equal_range()`。

## pair
对。可以视作只含有两个元素的结构体，可以插入到`map`里面。
### 声明方式
```cpp
pair<string, string> p("f8fq", "gfm");
```
可以使用`first`和`second`访问对内元素，类似结构体。
```cpp
p.first = "f8fq";
p.second = "gfm";
```
可以使用`make_pair`来创建`pair`：
```cpp
pair<string, string> p;
p = make_pair("f8fq", "gfm");
```
## set
不重复且有序的容器。
### 声明方式
```cpp
set<int> s;
```
默认从小到大排序(用`less`比较器)，也可以改为从大到小：
```cpp
set<int, greater<int>>;
```
数据类型为结构体时，可以重载结构体运算符。
### 常用函数
```cpp
s.begin()
s.end()
s.rbegin()
s.rend()

s.insert(value)
s.size()
s.empty()
s.clear()

s.find(value) //查找元素，有则返回迭代器，无则返回s.end()
s.count()

s.lower_bound()
s.upper_bound()

s.erase(iter) //删除迭代器位置的值
s.erase(value) //删除对应的值
s.erase(left, right) //删除两个迭代器之间的值[left, right)
```
### 相关容器
`multiset`、`unordered_set`、`unordered_multiset`。
如果是允许重复的容器，`erase(value)`会删去所有相等的值，`erase(s.find(value))`可以删除一个。

## string
字符串。与`C-string`不同，末尾没有`\0`。
### 声明方式
```cpp
string s1;
string s2("114514");
string s3("114514", 0, 3); //从0开始，长度为3
string s4("114514", 5); //长度为5
string s5(5, '1'); //5个1
string s6(s2, 2); //"4514", 从s2的下标2往后到结尾
```

C++中的可以使用`<`、`=`、`>`比较字典序，而且可以用`+`进行拼接。

可以使用类似`C-string`的下标访问对应位的字符。

可以直接使用`cin`读入字符串：
```cpp
string s;
cin >> s
```
也可以使用`getline()`读入一行：
```cpp
getline(cin, s);
```
但是会把上一个输入的换行读入，所以在这之前要`getchar()`。
### 常用函数
```cpp
s.size()
s.length() //这两个一样

s.push_back(char) //在结尾加字符
s.insert(iter, char) //用迭代器在对应位置插入字符
s.append(str) //在末尾拼接字符串

s.erase(iter) //用迭代器删除对应字符
s.erase(left, right) //删除[left, right)所有字符
s.erase(pos, len) //从下标位置往后删len个字符
s.clear()

s.s.replace(pos,n,str) //从索引pos开始的n个字符替换为str 
s.replace(pos,n,n1,c) //从索引pos开始的n个字符替换为n1个字符c 
s.replace(iter1,iter2,str) //把当前字符串[iter1,iter2)区间替换为str，iter1和iter2是迭代器

s.substr(pos, n) //从索引pos往后截取n个字符

s.find(str, pos) //从索引pos开始向右查找子串str，不提供pos时默认从头查找，找到则返回子串第一次出现开头索引，否则返回-1
s.rfind(str, pos) //从索引pos向左查找子串，不提供pos默认从结尾，找的是子串自右向左第一次出现（自左向右最后一次）

find_first_of(chars, pos) //找第一个属于 chars 中任意字符的位置。
find_last_of(chars, pos) //从右边找最后一个属于 chars 中任意字符的位置。
find_first_not_of(chars, pos) //找第一个不属于 chars 的字符。
find_last_not_of(chars, pos) //从右边找最后一个不属于 chars 的字符。
```

## tuple
pair的升级版，任意数量的元素的多元组。
### 声明方式
```cpp
tuple<int, int, string> a(1, 2, "abc");
```
可以使用`make_tuple`生成：
```cpp
tuple<int, int, string> a = make_tuple(1, 2, "abc");
```
访问时使用`get`：
```cpp
int first = get<0>(a);
```
`<>`内的数表示组内第几个元素，从左到右，从0开始。
`tuple`是可排序的。在排列时从左到右依次比较，这个特性可用于优先队列。
```
priority_queue<
    tuple<long long, int, int>,
    vector<tuple<long long, int, int>>,
    greater<tuple<long long, int, int>>
> pq;
```
不过默认的比较器只能实现所有元素同方向的比较，如果组内元素有些从小到大有些从大到小则应该自己写一个用于比较的结构体。
# algorithm
algorithm库实现了一些用于容器的算法
## 排序
### sort
```cpp
sort(a.begin(), a.end(), cmp)
```
需要传入两个迭代器，以及一个比较函数，可以自己实现比较函数来自定义排序方式。
### partial_sort
```cpp
partial_sort(a.begin(), a.begin() + k, a.end())
```
将`[begin, end)`之间最小k个元素排序并放在`[begin, begin + k)`。
部分排序。
### stable_sort
稳定排序。
```cpp
stable_sort(a.begin(), a.end())
```
会保持相等的元素的相对顺序。