# Transfer 496 — arbitrary dilations: eight marked AP sites suffice for first-gap stability

Source [mac-mini S109 completeness-bridge backlog](https://github.com/eliottcassidy2000/math/commit/12fa4e20af24ccee702808bbc741ca0e66df9863). It asks whether primitive low-margin twelve-speed sets admit a scale-independent packet invariant, with the explicit warning that a second coordinate can climb with the first, making a single-component cap ineffective. The new result makes the common gcd of a large marked AP subset a *finite arithmetic state*, even when the common scale is arbitrarily large.

## Main theorem

Let A be twelve distinct positive integers with M(A)=max_t min_v ||vt||<=2/25. Suppose, for **some integer c>=1, at least eight elements of A lie in c{1,...,12}**. Then A is a dilation of one of

    {1,...,12},
    {1,...,11,24},
    {1,2,3,5,7,8,9,10,11,12,17,19}.

Their margins are respectively 1/13, 2/25, 2/25. In particular this closes the gap on the entire all-scale eight-anchor stratum, not merely on the direct low-speed prefix. On primitive A the listed sets are the only possibilities. This is a strict extension of the direct six-small stability theorem in a different direction; the hypotheses are not interchangeable. It does not exclude a primitive tight set having no such marked scale.

For seven marked AP sites the same arithmetic bridge gives a finite scale bank: **32 possible nontrivial primitive scales, all <=63, with 221 named-order multiset types**. The owner scan has closed the first five scales 2,3,4,5,6; the rest are not claimed closed in this note.

## 1. The scale is itself a divisor-conditional state

By scaling invariance it suffices to work with gcd(A)=1. If an original A with gcd g has cB contained in it where B contains at least seven distinct elements of [1,12], then gcd(B)=1 (any proper-multiple subset has at most six elements), so g divides c. After dividing by g the hypothesis is preserved.

Suppose exactly 12-r of the speeds lie in c[1,12], call the corresponding unscaled set B, and write the r genuine outside speeds w_i. For each define its order m_i=c/gcd(c,w_i), allowing order 1. Primitivity implies lcm_i m_i=c. The low threshold will be denoted h=2/25, alpha=2h=4/25.

**Conditional capacity lemma.** For each proper divisor d of c, put S_d={i:m_i divides d}, s=|S_d|, and define the compressed partial instance
`P_d=dB union { d*w_i/c : i in S_d }`.
All its displayed coordinates are integers. If P_d has a strict good time T at threshold h, lift to the c/d times t=(T+j)/(c/d), 0<=j<c/d. All already selected speeds remain strictly good at every lift. The remaining outsider i acts on that lift fiber with order

    k_i=m_i/gcd(m_i,d)>1.

Indeed p-adic valuations give ord_{c/d}(w_i) exactly k_i. Its bad closed arc contains at most floor(alpha*k_i)+1 points of a k_i-point equally spaced circle, even if an endpoint lies exactly on a sample. Hence the fraction of bad lift indices is at most

    b(k_i)=(floor(4*k_i/25)+1)/k_i.

Under M(A)<=h these remaining bad sets cover the entire lift fiber, giving the necessary inequality

    sum_{i:m_i not divides d} b(m_i/gcd(m_i,d)) >= 1        (*)

at **every proper divisor d** where P_d has a strict witness. No statistical independence is used. The rebasing step uses one common T and the entire jointly sampled residue fiber, not separate best phases.

## 2. Why all proper-divisor partial instances have strict witnesses

Induct on r, starting with the direct classification at scale 1 from [Transfer 494](https://github.com/eliottcassidy2000/each-problem/commit/862ac4c5fea1c54e7bcc2d74359a7ac96dbc9dd9) and the trivial r=0 AP.

For s=0, scaling reduces P_d to B, which admits a strict good time by adding arbitrary very large integer speeds to give a twelve-set retaining B and applying the direct classification. For 1<=s<r, fill P_d with any r-s of the original r missing speeds from d[1,12]. The completion now has 12-s>=12-(r-1) marked sites at scale d and only s genuine outsiders. The inductive all-scale classification for fewer outsiders applies.

Every such low completion would be a scale e times one of the three canonical boards. Its marked core contains at least seven of d[1,12], hence e divides d. If e<d, its unscaled canonical board would contain at least seven multiples of d/e>=2. None of the three canonical boards has seven multiples of any integer >=2 (each has at most six). Therefore e=d. For s=1 precisely one canonical board can be a low completion, namely the one-replacement shape. For s=2 again at most one, the two-replacement shape. For s>=3 none. There are binom(r,s)>1 possible distinct completions by missing AP coordinates. At least one has M>h, so the partial P_d also has M>h. Since d<c, lcm(m_i)=c guarantees s<r. The inequality (*) therefore holds for all proper d. This reasoning works through r=5 and also yields the stated conditional bridge for r=6 once the r=5 induction has been proved: every completion with s<6 then has at least seven marked sites even though the original six-site base might have gcd>1.

## 3. Finite scale bound before a single physical outsider is enumerated

Let K_j=max {m>=2 : j b(m)>=1}, and K_1=1 if the set is empty. Because b(m)<=alpha+1/m, the list is finite for j<=6; direct integer inequalities give

```
 j     1   2   3    4    5    6
 K_j   1   2   3    8   25   150
```

Begin at d=1. If d<c, (*) says some remaining effective order k_i satisfies k_i<=K_{r-s}. Adjoin this order by replacing d with lcm(d,m_i)=d*k_i. At least one new outsider order divides the enlarged d, so s increases. Iterate. A state with only one remaining nonconstant outsider cannot satisfy (*), so reaching d=c must occur before that singleton branch. Thus c<=prod_{j=2}^r K_j. This is a genuine descent certificate on the finite **order interface**, not a claim that raw speed or denominator debt decreases.

The resulting crude scale caps for r=1,2,3,4,5 are 1,2,6,48,1200. Now enumerate the r-multisets of divisors of each c in the cap, requiring lcm=c and (*) for every proper divisor. All tests have an integer common denominator c, hence the finite reduction is exact. For r=2 only {c=2: (2,2)} survives. For r=3 the patterns are

    c=2 (1,2,2), (2,2,2);
    c=3 (3,3,3);
    c=4 (2,4,4).

For r=4 the eight possible nontrivial scales are 2,3,4,6,7,8,9,14, with pattern counts 3,2,4,4,1,4,1,1 (20 total). For r=5 there are 32 scales and 221 patterns, listed at the end of the output. No phase-realizability claim follows merely from a surviving pattern. The all-divisor gate is much stronger than checking one unconditioned union budget. It specifically keeps *joint climb*: selecting one order shrinks the effective orders of the other actual coordinates, and the proof chooses a new strict time for the known partial set.

## 4. Physical census closes through four arbitrary-scale replacements

Use the exact continuous owner compiler from Transfer 494 at each surviving c and each base B. This time candidate outsider speeds may be any positive integer outside c[1,12], including smaller than the scaled core. At each branch require that the selected orders be a submultiset of one of the surviving order patterns. This is only a necessary filter. Every actual cover must still pass the literal owner and residual interval tests. At the last coordinate the same q=2..12 divisibility necessity and exact tooth containment are enforced.

At r=2 one nontrivial scale, 66 bases; at r=3 three scales, 660 bases; at r=4 eight scales, 3960 bases. **Zero primitive low-margin completions at every nontrivial scale**, with no early empty interval assertion failure. All base and speed heights are accounted for by the finite owner proof. The scale-1 cases are already classified by Transfer 494. This completes the induction for all r<=4. The non-pattern-filtered stronger runs at r=2,c=2 and r=3,c=2,3,4 also independently return only the three canonical boards dilated by the relevant c, with respectively 78 and 285 base-labelled completions as dictated by their number of marked sites.

At r=5 the first five scales 2,3,4,5,6 are fully run with zero survivors; the remaining 27 scales are still pending. The all-divisor finite reduction for r=5 follows unconditionally from the now completed r<=4 induction. No r=5 unrestricted scale closure claimed.

## 5. Denominator debt is not a stand-alone monotone

For the source's n=13 convention and reduced optimum M=m/q, the stated debt 13m-q equals q(13M-1). The tight AP has debt 0, the wound ray {1,...,11,12k} has reduced optimum k/(12k+1) and debt k-1. Moving its last speed from 12k to 12k+1 gives M=1/12 (t=1/12 works, and the first eleven cap it), reducing debt to 1 while *increasing* M for k>=3. On the threshold 1/13, define total overlap surplus as the integral of (depth-1)_+, with all twelve closed bad teeth. Its exact value is 11/13 plus strictly good phase mass. At w=36,37 the good masses are respectively 1/117 and 1864/185185 (exact interval intersections), so the suggested opposing monotonicities fail simultaneously: debt decreases 2 to 1 while wasted comb mass increases. These are closed-ray examples, not counterexamples to stability.

The primitive ray c{1,...,11} union {12c+1} has M=1/12 and hence debt 1 for every c: normalized optimal phase 1/12, then choose j so (1/12+j)/c avoids the outsider bad arc. All c can be arbitrarily large. Thus neither reduced debt nor literal maximal speed alone gives a finite scale confinement. The coupled divisor-conditional order test avoids this by using strict-good partial completions, rather than asserting a monotone scalar.

## Exact replay

Below are the completed physical pattern-filtered outputs and the r=5 arithmetic pattern counts. Replay with c++ program owner.cpp, g++ -O3 owner.cpp -o owner, then ./owner 2 25 r c, using the scales described above in order of r. The printed brackets have the same interpretation as Transfer 494. An independent enumeration of order patterns is included after the owner code.

```text
2/25 R 2 scale 2 roots 66 stats [66,91,0,4208,66] [0,0,0,0,0] [0,0,0,0,0] 
2/25 R 3 scale 2 roots 220 stats [220,108,406,23668,24] [406,160,8,30327,398] [8,33,117,0,0] [0,0,0,0,0] 
2/25 R 3 scale 3 roots 220 stats [220,162,2,33016,218] [2,29,0,107,2] [0,0,0,0,0] [0,0,0,0,0] 
2/25 R 3 scale 4 roots 220 stats [220,216,95,50081,135] [95,134,0,9042,95] [0,0,0,0,0] [0,0,0,0,0] 
2/25 R 4 scale 2 roots 495 stats [495,213,2271,94617,2] [2271,112,1905,273822,1071] [1905,160,48,160385,1860] [48,80,714,0,0] [0,0,0,0,0] 
2/25 R 4 scale 3 roots 495 stats [495,320,1946,164435,1] [1946,168,133,362408,1841] [133,105,0,17972,133] [0,0,0,0,0] [0,0,0,0,0] 
2/25 R 4 scale 4 roots 495 stats [495,426,2498,253159,0] [2498,224,882,649881,1963] [882,160,0,110371,882] [0,0,0,0,0] [0,0,0,0,0] 
2/25 R 4 scale 6 roots 495 stats [495,640,992,339075,34] [992,240,10,256798,983] [10,80,0,1266,10] [0,0,0,0,0] [0,0,0,0,0] 
2/25 R 4 scale 7 roots 495 stats [495,746,0,399296,495] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] 
2/25 R 4 scale 8 roots 495 stats [495,853,773,512030,52] [773,293,4,289161,769] [4,126,0,781,4] [0,0,0,0,0] [0,0,0,0,0] 
2/25 R 4 scale 9 roots 495 stats [495,960,226,545625,297] [226,360,0,80891,226] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] 
2/25 R 4 scale 14 roots 495 stats [495,1493,0,885784,495] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] 
2/25 R 5 scale 2 roots 792 stats [792,349,9428,323126,0] [9428,402,21254,2226602,2138] [21254,171,8934,2624859,14463] [8934,196,126,782396,8811] [126,98,2294,0,0] [0,0,0,0,0] 
2/25 R 5 scale 3 roots 792 stats [792,523,9029,562100,0] [9029,603,17172,4095784,2584] [17172,257,2486,3442959,15107] [2486,156,2,351553,2484] [2,52,62,0,0] [0,0,0,0,0] 
2/25 R 5 scale 4 roots 792 stats [792,698,10437,833764,0] [10437,804,23494,6613176,2715] [23494,342,6113,6630293,18836] [6113,208,2,931693,6111] [2,52,39,0,0] [0,0,0,0,0] 
2/25 R 5 scale 5 roots 792 stats [792,872,43,840178,751] [43,315,0,19074,43] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] 
2/25 R 5 scale 6 roots 792 stats [792,1047,12415,1270394,0] [12415,1206,20255,10667978,6686] [20255,297,1058,6469875,19403] [1058,198,0,189419,1058] [0,0,0,0,0] [0,0,0,0,0] 
r=5 scales=32 patterns=221 exam=4613939
2 4
3 3
4 8
5 1
6 15
7 2
8 12
9 4
10 4
12 25
13 1
14 9
15 3
16 11
18 14
19 1
20 8
21 5
24 31
25 1
26 3
27 2
28 15
30 1
32 8
36 2
38 1
39 1
42 14
52 1
56 9
63 2
```

```cpp
#include<bits/stdc++.h>
using namespace std;using L=long long;using I=__int128_t;
struct F{L n,d;F(L a=0,L b=1):n(a),d(b){assert(d>0);}};bool operator<(F a,F b){return (I)a.n*b.d<(I)b.n*a.d;}
F operator-(F a,F b){return F(a.n*b.d-b.n*a.d,a.d*b.d);}
using S=vector<pair<F,F>>;
int p=2,q=25,R=3,scale=2;long long st[7][5];vector<int>missing,selected;unordered_set<L>blocked;
S cut(const S&A,int v){S B;B.reserve(A.size()+4);for(auto [l,r]:A){
 L k0=l.n*v/l.d,k1=(r.n*v+r.d-1)/r.d;
 for(L k=k0;k<k1;k++){F a=max(l,F(k*q+p,(L)q*v)),b=min(r,F((k+1)*q-p,(L)q*v));if(a<b)B.emplace_back(a,b);}
 }return B;}
L bound(F w,int r){assert(w.n>0);L K=(2LL*(r-1)*p)/(q-2*r*p);return (I)2*r*p*(K+1)*w.d/((I)q*w.n);}
L primitive(F x,L v){L z=v*x.n,k=z/x.d,s=z%x.d;return 2*p*k*x.d+min(q*s,p*x.d)+max(0LL,q*s-(q-p)*x.d);}
bool owner(pair<F,F> z,L v,int r){
 auto [a,b]=z;
 I n=(I)primitive(b,v)*a.d-(I)primitive(a,v)*b.d;
 I len=(I)b.n*a.d-(I)a.n*b.d;
 return r*n>=(I)v*q*len;
}
bool finalcovers(const S&A,L v){for(auto [l,h]:A){
 L k=(2*v*l.n+l.d)/(2*l.d);
 if((I)q*abs(v*l.n-k*l.d)>(I)p*l.d || (I)q*abs(v*h.n-k*h.d)>(I)p*h.d)return false;
 }return true;}
void printsol(){cout<<"sol missing";for(int v:missing)cout<<" "<<v;cout<<" added";auto s=selected;sort(s.begin(),s.end());for(int v:s)cout<<" "<<v;cout<<endl;}

I primQ(I z,L Q){I k=z/Q,s=z%Q,t=(I)p*(Q/q);return 2*t*k+min(s,t)+max((I)0,s-(Q-t));}
bool legal(L v);
void jointbank(const S&A,int r,vector<L>&best){
 L Q=q;for(auto[a,b]:A){I x=(I)Q/gcd(Q,a.d)*a.d;if(x>100000000000000000LL)return;Q=x;x=(I)Q/gcd(Q,b.d)*b.d;if(x>100000000000000000LL)return;Q=x;}
 vector<pair<L,L>>Z;L T=0;for(auto[a,b]:A){L l=a.n*(Q/a.d),h=b.n*(Q/b.d);Z.emplace_back(l,h);T+=h-l;}
 L C=(I)2*r*p*(q-2*p)*Z.size()*Q/((I)q*(q-2*r*p)*T);
 if(C>20000)return; // optional optimization, not a prune
 vector<L> c;
 for(L v=1;v<=C;v++){if(blocked.count(v)||!legal(v))continue;I n=0;for(auto[a,b]:Z)n+=primQ((I)v*b,Q)-primQ((I)v*a,Q);if(r*n>=(I)v*T){c.push_back(v);if(c.size()>=best.size())return;}}
 best=move(c);
}

vector<vector<int>> patterns;
bool legal(L v){
 if(v%scale==0&&v/scale<=12)return false;
 vector<int> C(scale+1,0);C[scale/gcd((L)scale,v)]++;
 for(L x:selected)C[scale/gcd((L)scale,x)]++;
 if(patterns.empty())return true;
 for(auto P:patterns){vector<int>D(scale+1,0);for(int x:P)D[x]++;bool yes=true;for(int k=1;k<=scale;k++)if(C[k]>D[k]){yes=false;break;}if(yes)return true;}
 return false;
}
void visit(S A,int r,int need){
 st[R-r][0]++;
 if(A.empty()){assert(!r);printsol();return;}
 if(!r)return;
 sort(A.begin(),A.end(),[](auto a,auto b){return b.second-b.first<a.second-a.first;});
 L B=bound(A[0].second-A[0].first,r);auto &s=st[R-r];s[1]=max(s[1],B);
 if(r==1){
  L step=1;for(int d=2;d<=12;d++)if(need>>(d-2)&1)step=lcm(step,(L)d);
  for(L v=step;v<=B;v+=step){if(blocked.count(v)||!legal(v))continue;s[2]++;if(finalcovers(A,v)){selected.push_back(v);printsol();selected.pop_back();}}
  return;
 }
 vector<L> best;bool init=false;
 for(int j=0;j<(int)A.size()&&j<4;j++){
  L cap=bound(A[j].second-A[j].first,r);vector<L> c;
  for(L v=1;v<=cap;v++){if(blocked.count(v)||!legal(v))continue;s[3]++;if(owner(A[j],v,r)){c.push_back(v);if(init&&c.size()>=best.size())break;}}
  if(!init||c.size()<best.size()){best=move(c);init=true;}if(best.empty()){s[4]++;return;}
 }
 if(A.size()>1){jointbank(A,r,best);if(best.empty()){s[4]++;return;}
  for(int j=1;j<(int)A.size()&&j<4;j++){jointbank({A[0],A[j]},r,best);if(best.empty()){s[4]++;return;}}
 }
 for(L v:best){s[2]++;int nm=need;for(int d=2;d<=12;d++)if(v%d==0)nm&=~(1<<(d-2));
 blocked.insert(v);selected.push_back(v);visit(cut(A,v),r-1,nm);selected.pop_back();
 }
 for(L v:best)blocked.erase(v);
}
int main(int argc,char**argv){if(argc>2){p=atoi(argv[1]);q=atoi(argv[2]);}if(argc>3)R=atoi(argv[3]);scale=argc>4?atoi(argv[4]):2;int start=0,end=4096;
 vector<int>D;for(int d=1;d<=scale;d++)if(scale%d==0)D.push_back(d);
 vector<int>C;
 function<void(int)>gen=[&](int lo){if((int)C.size()==R){int l=1;for(int m:C)l=lcm(l,m);if(l!=scale)return;
 for(int d:D)if(d!=scale){ // exact common denominator scale, m|scale
  L total=0;for(int m:C){int k=m/gcd(m,d);if(k>1)total+=(4*k/25+1)*(scale/k);}
  if(total<scale)return;}
 patterns.push_back(C);return;}
 for(int j=lo;j<(int)D.size();j++){C.push_back(D[j]);gen(j);C.pop_back();}};
 gen(0);assert(!patterns.empty());
 assert(2*R*p<q);
 int roots=0;
 for(int mask=start;mask<end;mask++)if(__builtin_popcount(mask)==R){S A={{F(0),F(1,2)}};missing.clear();int need=(1<<11)-1;for(int v=1;v<=12;v++){if(mask>>(v-1)&1)missing.push_back(v);else{A=cut(A,scale*v);blocked.insert(scale*v);for(int d=2;d<=12;d++)if((scale*v)%d==0)need&=~(1<<(d-2));}}visit(A,R,need);assert(blocked.size()==12-R);blocked.clear();roots++;if(roots%10==0)cerr<<"root "<<roots<<" mask "<<mask<<" depth "<<st[0][2]<<" "<<st[1][2]<<" "<<st[2][2]<<" "<<st[3][2]<<" "<<st[4][2]<<" "<<st[5][2]<<endl;}
 cout<<p<<"/"<<q<<" R "<<R<<" scale "<<scale<<" roots "<<roots<<" stats ";for(int i=0;i<R+1;i++)cout<<"["<<st[i][0]<<","<<st[i][1]<<","<<st[i][2]<<","<<st[i][3]<<","<<st[i][4]<<"] ";cout<<endl;
}
```

Independent all-divisor scale bank enumeration (for example r=5, cap=1200):
```cpp
#include<bits/stdc++.h>
using namespace std;using L=long long;
int main(int argc,char**argv){int r=atoi(argv[1]),limit=atoi(argv[2]);L total=0,sc=0,exam=0;for(int c=2;c<=limit;c++){
 vector<int>D;for(int d=1;d<=c;d++)if(c%d==0)D.push_back(d);vector<int>M;L cnt=0;
 function<void(int,int)>gen=[&](int lo,int l){if((int)M.size()==r){if(l!=c)return;exam++;
 for(int d:D)if(d!=c){L s=0;for(int m:M){int k=m/gcd(m,d);if(k>1)s+=(4*k/25+1)*(c/k);}if(s<c)return;}
 cnt++;return;}
 for(int j=lo;j<(int)D.size();j++){M.push_back(D[j]);gen(j,lcm(l,D[j]));M.pop_back();}};gen(0,1);
 if(cnt){cout<<c<<" "<<cnt<<"\n";total+=cnt;sc++;}
 }cerr<<"r="<<r<<" scales="<<sc<<" patterns="<<total<<" exam="<<exam<<endl;}
```

## Three archived bridges and the remaining proof burden

- [A5 thirteen-generator Hecke order cone](https://github.com/eliottcassidy2000/math/commit/be8789d1d566cf985fe7794d166c88f0ac790cef) separates formal order constraints and actual realizability. Here the all-divisor inequalities similarly leave formal order multisets whose physical completion must be checked.
- [Eisenstein comb resonance 14/183](https://github.com/eliottcassidy2000/math/blob/58f31f46b4cc6b528c671ac131415295ae6cc662/05-knowledge/results/comb13_eisenstein_resonance_opus_20260703_S52.out) keeps the actual shifted phase instead of collapsing the 13-spaced comb to one zero at 1/13. The shared phase T on each conditional lift plays this exact role. [Numerology 13](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md) records separately typed occurrences.
- [The Zeckendorf endpoint-debt bridge](https://github.com/eliottcassidy2000/math/blob/ed4d23ae4e8c1d683aa69d3d38e25cf15b6d5ab5/04-computation/lrc_zeckendorf_bridge_s451.py) distinguishes an actual normal form from an analogy. Here divisor growth gives a finite recursion rather than assuming a Fibonacci order.
- [Local update/global read](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/archive-notes.md) carries local phase and widening separately, and the [power-fading principal mode](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-power-fading-principal-mode.md) separates relative and principal constraints rather than a single weighted scalar. The all-divisor capacities plus owner replay keep the corresponding separation here.
- The peer's [tree of overlapping repeat-price bags](https://github.com/eliottcassidy2000/each-problem/blob/d7495d7c7e982a6845cd603297478d4fc4c8da00/erdos-151/rank25-c3-junction-tree-repeat-price.md) likewise saves the shared separator before adding prices; our conditional lift argument is another exact shared-coordinate bound. Neither unrestricted #151, LRC, nor Collatz is solved. Complete the finite r=5 scale bank, then extend the divisor induction to r=6 (where K_6=150 and the crude scale cap is 180,000). The unbounded five-small/seven-outside regime still lacks an owner theorem.
