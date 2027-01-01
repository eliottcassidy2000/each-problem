# Every strong tournament minimizing Hamilton paths: a word and its unique decoding

Arthur Busch [proved the numerical minima](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf) (2006, Lemmas 1–2, Theorem 1 and Corollary 1), matching Moon's construction. Here we derive the equality cases at arbitrary order, extending the [finite classification through ten](https://github.com/eliottcassidy2000/each-problem/commit/5194d12f34586cf9fa7ade83285fd4b5d3710848). We do not claim literature priority. Write $H$ for the number of directed Hamilton paths and $c$ for directed Hamilton cycles counted up to rotation.

## Classification

For a word of parts $d_i$ summing to $n-1$, set $s_0=0$ and $s_i=d_1+\dots+d_i$. On $0,\ldots,n-1$ orient every arc forward **except** $s_i\to s_{i-1}$ for each part.

The following are exactly the strong minimizers up to isomorphism. Order of parts matters. Each row uses $m\ge1$.

|order|allowed words|number of classes|minimum $H$|
|---|---|---:|---:|
|$3m+1$|$m$ threes|1|$5^m$|
|$3m$|one two and $m-1$ threes|$m$|$3\cdot 5^{m-1}$|
|$3m+2$|one four **or** two twos, in either case with $m-1$ threes|$m(m+3)/2$|$9\cdot5^{m-1}$|

Every minimizer of order at least four is rigid. Hence the labeled counts there are $n!$ times the class counts. Converse reverses the word, so self-converse minimizers are exactly the palindromes.

## 1. Nonuniform cross-arcs always pay extra

Let strong cards $A,B$ of orders at least three cover $T$ and intersect exactly at $v$. Write $A'=A-v,B'=B-v$. For each pair of local Hamilton paths, merge their private lists before $v$ and separately after $v$, preserving the local orders on each side. A merge is always possible by Busch's path lemma. Every resulting path projects to the prescribed pair of paths; different pairs cannot coincide. This gives $H(T)\ge H(A)H(B)$.

**Strictness lemma.** If the arcs between $A',B'$ are not uniform and $|T|\ge6$, then
$$ H(T)-H(A)H(B)\ \ge\ 2c(A)c(B). $$
At order five nonuniformity still forces strictness.

Take one Hamilton cycle on each card, available in any strong tournament, and cut them at $v$:
$$v\,a_1\cdots a_s\,v,\qquad v\,b_1\cdots b_t\,v.$$
Write $P,Q$ for the private paths. Every shuffle that is a directed path may be prefixed **or** suffixed by $v$.

If there are two or more such shuffles, this cycle pair earns at least two excess paths: one with $v$ first, one with $v$ last, in two different projection fibers. Each such fiber determines its cycle pair.

Otherwise, the unique shuffle must respect **every** cross-arc. Indeed fix $b_j$ and consider inserting it in $P$. If it beats some $a_i$ but loses to a later $a_k$, insert it just before the first vertex it beats or just after the last one that beats it. Both positions work. Either insertion extends to a full shuffle with that insertion position: merge the two lists before $b_j$ and the two after it. Both earlier lists end with an arc to $b_j$ when nonempty, and dually for later lists. This contradicts uniqueness. Thus each $b_j$ loses to a prefix and beats the remaining suffix, with the location in the shuffle forced.

Name the side starting the shuffle $A$. Then $a_1$ dominates $B'$, and $b_1\to a_s$ because otherwise the entire cross rectangle would point from $A'$ to $B'$. Now take the global path
$$b_1,\ a_s,\ v,\ a_1,\ \operatorname{merge}(a_2,\ldots,a_{s-1};\ b_2,\ldots,b_t).$$
All transitions work, but the $B$ projection starts with the **wrong** arc $b_1,v$. This path lies outside every counted fiber. It remembers the cycle pair: the first vertex names the starting $B$ label, the second is the last $A$ label, and the remaining orders are read by restriction. In the converse tournament the shuffle is again unique, so the same construction, reversed back, supplies another invalid projection with $v$ third from last. These positions are distinct for $|T|\ge6$. The two orientations are separately injective and do not collide with paths from valid fibers. For five vertices the first invalid path alone suffices. This proves the lemma.

The argument does not assume that a local forbidden triple stays consecutive after arbitrary insertions.

## 2. Exactly which roots work in a uniform join?

Call a vertex a **right end** of a strong card if its outdegree there is one and deleting it leaves a nonstrong tournament. Define a **left end** by indegree one with the same deletion condition.

When $A'\to B'$ uniformly, equality holds **iff $v$ is a right end of $A$ and a left end of $B$**.

Before $v$ the two private lists occur in order $A',B'$, and likewise after it. Thus each valid projection pair has exactly one lift. A wrong projected incidence on $A$ can only be a wrong predecessor: the two private lists $L,R$ in $A'$ are directed paths covering it, $L$ ends in an out-neighbor of $v$, and $R$ is empty or starts at an out-neighbor of $v$. This suffices as well, by taking all of $B'$ just before $v$ in the order of a cycle cut at $v$. A wrong incidence on $B$ is dual.

To see when the bad $A$ cover exists, put $D=N_A^+(v)$. If $|D|=1$ then $R$ must be empty; its sole possible predecessor label must end a Hamilton path of $A'$. In a tournament possible last labels are precisely the terminal strong component (concatenate component paths, rotating a Hamilton cycle in any nonsingleton component). The unique out-neighbor is in the initial component by strength of $A$. Hence a bad cover exists exactly when $A'$ is strong.

If $|D|\ge2$, some $x\in D$ leaves an initial component of $A'-x$ meeting $D$. To prove this, suppose not, and denote these initial components by $S_x$. They avoid $D$ and dominate every outside vertex in $A'-x$. By strength of $A$, some $u_x\in S_x$ is beaten by $x$: no other outside vertex can enter $S_x$. For distinct $x,y\in D$, $S_y$ dominates $x$, so $u_x\notin S_y$, and likewise $u_y\notin S_x$. The two initial components now force both arcs between $u_x,u_y$, impossible. With the asserted $x$, take $L=(x)$ and start $R$ in $D$ in that initial component. This proves the criterion.

## 3. Joining ends cannot create a branching extremizer

At an equality join $A'\to B'$, right ends of the result can occur only in $B'$, since $v$ and every vertex of $A'$ have at least two outgoing arcs. The outdegree of $z\in B'$ is unchanged. After deleting $z$, the full card is strong iff every remaining vertex of $B$ can reach $v$ within $B-z$: $A$ is strong, reaches all of $B'$ via $A'$, and $B'$ can pass to $A$ only through $v$.

If $|B|\ge4$ and $B-z$ is nonstrong, $v$ cannot be in its terminal component. It has indegree at most one. A terminal singleton would receive at least two arcs, and a larger terminal component would contribute both an internal predecessor and one from outside. Thus the right ends are exactly those inherited from $B$ (none is $v$). If $B$ is a triangle $v\to u\to w\to v$, the only right end after the join is $w$. The left-end rule is dual.

A single part of size $d=2,3,4$ is the nearly transitive tournament of order $d+1$ with the long edge reversed. At $d=2$ all three vertices qualify for either end, equivalent by rotation if one is marked. At $d=3,4$ the two outer labels are respectively the unique left and right ends: deletion of the other degree-one candidate leaves a strong shorter part. Therefore concatenating words by identifying the right end with the next left end and directing all other cross-arcs forward gives exactly the stated construction, independently of parenthesization. The triangle rule ensures the free end is the correct one even when a triangle later becomes an interior part. Every resulting word card of order at least four has unique left and right ends.

By Busch's splitting lemma any strong card of order at least five is nearly transitive or admits the splitting considered above. Strong orders three and four are the single part cards (for four, orient a Hamilton four-cycle and its two diagonals, whose four choices are equivalent by rotation). The nearly transitive case has $2^{n-2}+1$ paths, strictly above the minimum for $n\ge6$. Indeed it exceeds the floor at 6,7,8 and increases faster under adding three vertices. For any split the two local minima multiply to at least the global minimum by Busch's three formulas. Hence a minimizing card must split with equality and both local cards minimizing. By §§1–2 and the end rule, induction gives precisely a word of twos, threes and fours. Conversely each such word is strong and has $H=3^{\#2+2\#4}5^{\#3}$ by repeated equality. Matching the prime exponents with the known minimum gives exactly the displayed rows.

## 4. The word can be read without knowing the split

For $n\ge4$ recover the left end $s_0$ and its only in-neighbor $s_1$. If $s_1$ is the right end, this is a single part. Otherwise $s_1$ has as its in-neighbors the first part's interior labels and **one** additional vertex, $s_2$. This set is transitive in the forward order, with $s_2$ last. Recover the interior, $s_1$, and $s_2$ in their correct positions; then repeat with $s_1$ as the known start of the remaining word. A last triangle with known start has its order forced as well. A single part's interior is transitive. Thus the entire labeled order is forced, proving rigidity and injectivity. Counting the words gives the table.

## 5. Independent finite check of the 4 + 4 interface

With row masks 8,1,3,6 on each card, the matrix of minima over all private cross choices is
~~~text
33 35 29 25
35 41 31 29
29 31 41 35
25 29 35 33
~~~
The only equality triples (first root, second root, nine-bit cross mask) are (0,3,511) and (3,0,0). The $4^2\cdot2^9=8192$ cases below serve only as a check on the argument.

~~~python
def census():
 adj=[8,1,3,6]
 def H(A):
    n=len(A);m=(1<<n)-1
    dp=[[0]*n for _ in range(m+1)]
    for j in range(n):dp[1<<j][j]=1
    for s in range(1,m):
        for j,h in enumerate(dp[s]):
            t=A[j]&~s
            while t and h:
                l=t&-t;t-=l
                dp[s+l][l.bit_length()-1]+=h
    return sum(dp[m])
 out=[];best=[]
 for x in range(4):
    row=[]
    for y in range(4):
        base=[0]*7
        for root,start in ((x,1),(y,4)):
            p=list(range(start,start+3));p.insert(root,0)
            for i in range(4):
                for j in range(4):
                    if adj[i]>>j&1:base[p[i]]|=1<<p[j]
        mn=10**6
        for s in range(512):
            A=base[:]
            for i in range(3):
                for j in range(3):
                    if s>>(i*3+j)&1:A[1+i]|=1<<(4+j)
                    else:A[4+j]|=1<<(1+i)
            h=H(A);mn=min(mn,h)
            if h==25:best.append((x,y,s))
            if 0<s<511:assert h>=27
        row.append(mn)
    out.append(row)
 print(out,best)
census()
~~~
