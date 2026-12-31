# Ordinary log-concavity of tournament odd-cycle packings breaks first at ten

**Theorem (finite reduction + exact computation).** Let α_j count unordered sets of j vertex-disjoint simple directed odd cycles on a tournament of order n. Distinct cyclic orderings count separately modulo rotation. The coefficient sequence of P(z)=Σα_j z^j is ordinarily log-concave on every tournament for n≤9. At each order n≥10 there is a **strong** tournament whose top ordinary log-concavity inequality fails. At order nine the only equality α₂²=α₁α₃ with α₃>0, up to isomorphism, is the three-triangle single-return construction, with P=1+49z+7z²+z³.

This distinguishes the ordinary coefficient question in [the archive](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L33115) from [Weil's real-rootedness threshold at nine](https://github.com/eliottcassidy2000/each-problem/commit/5ca1fb7079976989fe8ac4f92a9c8bd4d3f4654c). The range n≥15 is [Cauchy's result](https://github.com/eliottcassidy2000/each-problem/commit/2152654d32cdff76a130ea7d9dcfa2d4e092f54a). New here are the changed endpoint blocks for the small orders, and the nine-site converse.

## Witnesses at 9 to 14

Let Aₐ, for a=0,1, be the increasing transitive tournament on 3+a vertices with its extreme edge reversed. Mark the last vertex. Put in forward order Aₐ, m copies of the cyclic triangle, and the converse of A_b. Reverse just the arc from the first mark to the last mark. This board is strong: all blocks are strong, and the return closes a directed route through them.

All internal odd cycles of an endpoint block use its mark, and there are 1+a or 1+b such cycles. A mixed cycle necessarily uses the return, hence precludes every other mixed cycle. In the first block it chooses a simple path starting at the mark, including a singleton. For a=0 the counts by vertex length are (1,1,1); for a=1 they are (1,1,2,1), since after the forced return inside this block one can choose any increasing subset of the two intermediate vertices. The last block has the corresponding path ending at its mark.

Combining these, let E=(1+a)(1+b)+(2+a)(2+b), O=(1+a)(2+b)+(2+a)(1+b) count even and odd endpoint totals. A middle triangle contributes (4+z,6): no visit leaves an optional internal triangle, there are three two-vertex paths, and six singleton or three-vertex paths. Convolution by parity and extraction of the odd part gives

    P = (1+(1+a)z)(1+(1+b)z)(1+z)^m
        + (z/2)[(O+E)(z+10)^m + (O−E)(z−2)^m].

The excluded length-two walk is even. The final column is α_(d−1)²−α_(d−2)α_d at d=m+2.

| n | a,b,m | coefficients in increasing order | deficit |
|---|---|---|---:|
|9|0,0,1|1,49,7,1|0|
|10|1,0,1|1,80,12,2|−16|
|11|1,1,1|1,131,20,4|−124|
|12|0,0,2|1,452,98,8,1|−34|
|13|1,0,2|1,753,161,14,2|−126|
|14|1,1,2|1,1254,265,24,4|−484|

For completeness, take a=b=0 with t extra middle singletons. When t=0 the deficit is (m−1)(m−70)/2. For t≥1 their parity transfer kills the difference mode, so the mixed term is Bz(z+10)^m where B=9·2^(t−1), and the deficit is B²+(4−8m)B+(m+2)(m+3)/2. At 15≤n≤32 take t=n mod 3 and m=(n−t)/3−2; substitution gives negative deficits. For n≥33 start at t in {1,2,3} making n=3(m+2)+t. Then m≥8 and B≤5m. While B<m/2 replace (t,m) by (t+3,m−1). On crossing, B<4(m+1)≤5m since the previous m exceeded 18. On [m/2,5m] the deficit is negative by convexity and evaluation at both endpoints for m≥2. This is the earlier large-order proof.

## Why no smaller counterexample exists

Always α₂≤binom(α₁,2), and no pack has more than floor(n/3) cycles. The only outstanding check through nine is thus α₂²≥α₁α₃ on nine sites admitting three disjoint directed triangles. Mark such a partition and label the triangles cyclically on the triples 012,345,678. Their cross-arcs are three arbitrary 3×3 binary matrices, 2^27 possibilities.

Independent rotations of the three triples and permutations of the triples form a group of order 162. The replay keeps the lexicographically least matrix triple (AB,BC,CA) per orbit. Reversing the order of a matrix pair complements its transpose. A preliminary test requires AB to be least among rotations of all six ordered pairs; then every relabeling tied there is examined on the remaining two matrices. Summing the orbit sizes gives the complete 2^27. This is a census of **marked** orbits, not a count of unmarked isomorphism classes. One equality orbit suffices for unmarked uniqueness.

In each representative enumerate simple directed cycles with their minimum vertex first. The only two-pack sizes are 3+3 and 3+5. Count unordered disjoint triangle pairs. For each triangle sum the six five-site cycle counts in its complement. The number of disjoint triangle pairs whose three-site complement is cyclic equals 3α₃. No overcount from alternative choices of the marked partition enters the inequality. All counts fit signed 32-bit integers: α₁≤Σ_{k=3,5,7,9} binom(9,k)(k−1)! = 69432, α₂≤binom(84,2)+84·6·24, α₃≤280. The calculation below tests the actual coefficients, not the normalized Newton inequality.

## Replay (C++17, compile with -O3)

Output:

    min 0: 0 0 255 -> 49 7 1
    total 134217728 orbits 829840 ties 1 negatives 0 min 0

```cpp
#include <cstdio>
#include <algorithm>
#include <cstdint>
#include <vector>
using namespace std;
int rot[512][3][3],rev[512],mn[512],G[9],cy[512],tri[84],nt,c1,c2,c3;
void dfs(int i,int x,int S,int len){
 if((len&1)&&len>=3&&(G[x]>>i&1)){++cy[S];++c1;if(len==3)tri[nt++]=S;}
 for(int t=G[x]&~S&~((2<<i)-1); t;t&=t-1)dfs(i,__builtin_ctz(t),S|(t&-t),len+1);
}
void test(){
 fill_n(cy,512,0);nt=c1=c2=c3=0;
 for(int i=0;i<7;i++)dfs(i,i,1<<i,1);
 int pairs=0;
 for(int i=0;i<nt;i++){
   int U=511^tri[i];
   for(int j=i+1;j<nt;j++)if(!(tri[i]&tri[j])){pairs++;c3+=cy[U^tri[j]];}
   for(int t=U;t;t&=t-1)c2+=cy[U^(t&-t)];
 }
 c2+=pairs;c3/=3;
}
void insert(int i,int j,int x){
 for(int a=0;a<3;a++)for(int b=0;b<3;b++){
  int u=i*3+a,v=j*3+b;
  if(x>>(3*a+b)&1)G[u]|=1<<v;else G[v]|=1<<u;
 }
}
int main(){
 for(int m=0;m<512;m++){
  mn[m]=512;
  for(int a=0;a<3;a++)for(int b=0;b<3;b++){
   int x=0;
   for(int i=0;i<3;i++)for(int j=0;j<3;j++)
    if(m>>(3*i+j)&1)x|=1<<(3*((i+a)%3)+(j+b)%3);
   rot[m][a][b]=x;mn[m]=min(mn[m],x);
  }
  for(int i=0;i<3;i++)for(int j=0;j<3;j++)if(!(m>>(3*i+j)&1))rev[m]|=1<<(3*j+i);
 }
 long long total=0,count=0,tie=0,neg=0;int best=1<<30;
 for(int x=0;x<512;x++)if(mn[x]==x&&mn[rev[x]]>=x)
 for(int y=0;y<512;y++)if(mn[y]>=x&&mn[rev[y]]>=x)
 for(int z=0;z<512;z++)if(mn[z]>=x&&mn[rev[z]]>=x){
  int M[3][3]={{0,x,rev[z]},{rev[x],0,y},{z,rev[y],0}};
  int stab=0;
  for(int i=0;i<3;i++)for(int j=0;j<3;j++)if(i!=j){
   int k=3-i-j;
   if(mn[M[i][j]]!=x)continue;
   for(int a=0;a<3;a++)for(int b=0;b<3;b++)if(rot[M[i][j]][a][b]==x)
   for(int c=0;c<3;c++){
    int u=rot[M[j][k]][b][c],v=rot[M[k][i]][c][a];
    if(u<y||(u==y&&v<z))goto skip;
    if(u==y&&v==z)stab++;
   }
  }
  total+=162/stab;count++;
  for(int i=0;i<9;i++)G[i]=1<<((i/3)*3+(i+1)%3);
  insert(0,1,x);insert(1,2,y);insert(2,0,z);test();
  if(c2*c2-c1*c3<best){
   best=c2*c2-c1*c3;
   if(best<=0){printf("min %d: %d %d %d -> %d %d %d\n",best,x,y,z,c1,c2,c3);fflush(stdout);}
  }
  if(c2*c2==c1*c3)tie++;
  if(c2*c2<c1*c3)neg++;
  skip:;
 }
 printf("total %lld orbits %lld ties %lld negatives %lld min %d\n",total,count,tie,neg,best);
}
```
