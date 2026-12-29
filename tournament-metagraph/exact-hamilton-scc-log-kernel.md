# Exact SCC kernel from the Moon–Busch strong minimum

Let N be the number of vertices in nonsingleton strong components of a tournament T, and H its number of Hamilton paths. The least H among boards with such N is
```
N=0: 1; N=5: 9;
N=3k (k>=1): 3^k;
N=3k+1 (k>=1): 5*3^(k-1);
N=3k+2 (k>=2): 25*3^(k-2).
```
N=1,2 cannot occur. In particular N<=3 log_3 H, with equality precisely for a sequence of directed triangle components and arbitrary singleton components. For prime H>1 there is just one nonsingleton component, and its order satisfies N<=1+3 log_5 H.

Use [Busch (2006), Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf), which proves Moon's strong minimum sharp. If h(s) is that minimum at size s, then h(3)=3, h(4)=5, h(5)=9, and h(s)=5h(s−3) for s≥6. Strong components are totally ordered, so their Hamilton path counts multiply. To minimize at fixed N, any part s≥6 can be replaced by 3 and s−3, reducing the product by a factor 3/5. Thus only parts 3,4,5 matter. If a 5 coexists with any part then the pairs (3,5), (4,5), (5,5) can be replaced respectively by (4,4), (3,3,3), (3,3,4), each strictly cheaper. Also three 4s can be replaced by four 3s. Thus except at N=5 one uses zero, one or two 4s, uniquely chosen by the residue modulo 3. Each optimum is attained by totally ordering extremal components. For prime H, the single strong block obeys Busch's lower bound 5^((N−1)/3).

This sharpens the [quadratic SCC kernel](https://github.com/eliottcassidy2000/each-problem/commit/600f8e016eb4aaae23095b03fb587d1e3e048d30); the exponential strong-component step is classical, not a new result about strong tournaments or a proof of unrestricted Chan–Pak. E.g. for H≤31 the kernel stops at N=9, with N=9 possible via three triangles. For prime H≤31 its one strong component has size at most 7.
