# A sharp +2 threshold and a fixed-score Chan–Pak residue constructor on the two Moore carriers

Lagrange, 2027-01-01. Finite enumeration with executable certificate, followed by an all-precision construction. **Not integer surjectivity.**

**Result.** Insist on the degree-two or degree-three diameter-two Moore graph as the intersection pattern of marked directed triangles, on the smallest physical carrier. For C5 the minimum possible triangle count is 10, and a marked triangle flip can already raise the full Hamilton path count by exactly 2 there. For Petersen, the minimum is 45, but **46** is the first triangle count allowing that +2 move. This is a threshold on actual completions, not on the independence polynomial of the marks.

More usefully, Petersen at exactly 45 supplies a pair with the *same* Hamilton count and a different two-path count. For every t≥1 one can prescribe **any odd residue modulo 147·2^t** in a strongly connected tournament on O(t²/log(t+2)) vertices. At each t the order, all named scores, all arcs off the marked triangles and the list of marked supports can be fixed before the residue is given. Only the directions of the ten triangles in each of several Petersen copies vary. Every copy induces a 45-triangle minimizer. In particular one can prescribe the dyadic bits and independently choose divisibility by 3 and exact 7-divisibility up to the mod-49 distinction. No bound placing H below the modulus is obtained.

## 1. Why keeping the unmarked cycles matters

H counts directed Hamilton paths. In the [Grinberg–Stanley formula](https://arxiv.org/abs/2307.05569), take all simple directed odd cycles of lengths 3,5,…≤n, identifying rotations but not different cycles on a support. Two occurrences conflict if they share any site. With P ranging over disjoint packs, including the empty pack, put
```
 H(T) = Σ_P 2^|P|,
 Q(T) = Σ_{S⊆V} H(T[S]) H(T[V−S])
      = Σ_P 2^|P| · 2^(n−Σ_{C∈P} (length(C)−1)).
```
Use H(empty)=1. For Q give every whole cycle and every unused vertex a binary color. Thus Q counts ordered pairs of paths partitioning the sites, empty parts permitted. It weights the *vacancies* differently. Both H and Q multiply under ordered joins (all edges forward across blocks), and Q(T) ≡ (−1)^n H(T) mod 3 since all length corrections are even.

The selected subgraphs alone contribute I(C5,2)=31 and I(Petersen,2)=461 to H. They are not the whole conflict graph: see the [full triangle-free obstruction](https://github.com/eliottcassidy2000/each-problem/commit/5eba4d7d37c23ba7110e2f96b7cc8f6391af534c). We keep all cycles, including those forced by the rest of the tournament.

The carrier and extremal cut inputs are [the double-seam matching and score DP](https://github.com/eliottcassidy2000/each-problem/commit/d1e2642bbc249e7cd6c9eab53e8d61475851a178) and [the Petersen 45-triangle budget](https://github.com/eliottcassidy2000/each-problem/commit/e67edb9808025d0a4d52c3413d57d171a48d0e67). Compare the [local completion analysis](https://github.com/eliottcassidy2000/each-problem/commit/78a8cf146c717a03ba0b46acf64d4fecae13cdf5). The additive operation below is the [backedge cone](https://github.com/eliottcassidy2000/math/commit/463f18a5c9346960362fe8d484624eee8b7bb0d8). The [earlier dyadic block method](https://github.com/eliottcassidy2000/math/commit/1d07d72d75faae92e4554a45e2d6c891d198baa8) varies block lengths to write digits. Here the same physical score vector works for every target, with a simultaneous odd-modulus filter.

## 2. Minimal carriers and their sharp switches

In both diagrams no site belongs to three marks, since that would give a triangle in the diagram. On C5 there are 15 incidences, hence at least eight sites. At eight, two disjoint seams must be doubled (each triangle needs a site for each neighbor). These form a maximum matching of C5, unique up to symmetry. On Petersen every mark spends all three sites on distinct neighbors, so the sites are exactly the 15 Petersen edges. This also explains the loss of the private port in passing from degree two to degree three. Both minimal carriers are strong as unions of intersecting directed triangles. Even if odd cycles of arbitrary lengths are allowed, equality in these site bounds forces triangles: for C5 any longer mark would need at least 17 incidences on eight sites, and for Petersen the incidence bound is tight.

Use the following lists, indexed from 0. Bit i of b reverses triple i from the cyclic order printed. Inconsistent shared-arc prescriptions are disallowed. Orient every free pair from larger to smaller specified score, before any explicit extra flip.
```
C: 012,123,345,456,670
P: (0,1,2),(3,4,5),(6,7,8),(9,10,11),(6,9,12),
   (3,10,13),(4,7,14),(0,11,14),(1,8,13),(2,5,12)
D: 12,12,12,2,6,10,8,7,8,4,2,4,10,2,6
```

For C take scores (5,5,6,4,1,2,2,3). The change b=0→16 reverses only 670, and H=155→157 at 10 cyclic triples. Over *all* minimum-triangle completions the ten H values are
```
149,155,157,159,169,171,173,193,197,241.
```
The only H values with multiple Q are 155 with Q=3032 or 3056, and 169 with Q=3136 or 3160. In each pair the 2-adic orders of Q differ.

For P and scores D, the 1024 choices b give **777** distinct H values, from 1232087 to 3654753. They occupy 127 of the 128 odd residues modulo 256, missing only 63. There are 96 distinct primes and 22 distinct seven-times-prime values among them (e.g. b=848 gives 1248953 and b=353 gives 1337231=7·191033). No two H differ by 2, and 4 is attained by the single switch 934→902: 2228135→2228139. These facts cover *every* 45-triangle completion by the orbit check below. The one H with two Q values is
```
       b       H           Q
 A    267    1749563    95900164
 B    298    1749563    95978260.
```

Now reverse the free arc 0→12 once, holding that change for both boards. Its endpoint scores 12,10 become 11,11, so exactly one more triple is cyclic. The switch **348→380** reverses just the marked (3,10,13), with H=1322341→1322343. This proves sharpness. Here 45 is the minimum number of triangles, not a claim that 1232087 is minimal H over arbitrary Petersen completions.

**Why the scan is exhaustive.** For a fixed set of prescriptions let f_i be the set of free neighbors and a_i the forced outdegree at i. Minimizing triangles maximizes Σ binom(outdegree,2). Every free arc must descend strictly in score at an optimum: reversing i→j when d_i≤d_j increases the latter sum by d_j−d_i+1. So enumerate free orders by
```
 dp(∅)=0,
 dp(M)=max_{i∈M} [ binom(a_i+|f_i∩M|,2) + dp(M−i) ].
```
Trace optimal choices sorted by nonincreasing score, then increasing label at ties. This retains every optimum, because tied pairs cannot be free and sorting by score recovers the same free orientations. For C this gives 480 (score,mask) pairs at 10. For P the forced outdegrees are all 2 for every b, so one DP suffices. Its 240 score vectors at 45 are exactly the orbit of D under permutations of the five Kneser letters and simultaneous converse. Each vector determines every free arc. Permuting or reversing the entire board permutes the available masks and preserves H,Q. Thus a single 1024-row scan suffices, even to exclude a +2 difference between arbitrary minimizers.

## 3. A digit constructor with no movement of the scores

Write T₁→T₂ for ordered join. Let K_j(T) put j transitive spectators before T, then add x,y with x→interior→y→x. Exactly
```
 H(K_j(T)) = H(T)+2^j Q(T).
```
If the path does not use y→x the two added sites are forced first and last. Otherwise the arc separates an ordered two-path cover. Every such cone on a nonempty interior is strong.

**Low bits.** Set M=147·2048. The 1024 choices H(K₁(P_b)) mod M have 777 residues. Products of two and three such choices have respectively 120376 and 150528 residues, the latter *all odd residues* modulo M. This bounded computation is included below. Retaining one predecessor per product gives a lookup constructor. Its three slots always have the same geometry.

**Higher bits.** Write h=H(A)=H(B), q₀=Q(A), q₁=Q(B). Both q have 2-adic valuation 2. Their difference is 78096=16·4881, so R=q₁/q₀ (after cancelling 4) has v₂(R−1)=2. Moreover 49 divides q₁ and h is prime to 21.

Starting at bit d=11, take the largest *even* b≥2 with 2·2^b+3≤d. Set r=2^b and j=d−2r−2, positive odd. In one cone K_j use r ordered copies with i of type B followed by r−i of type A, 1≤i≤r. Its exact count is
```
 F_i = h^r + 2^j q₀^(r−i) q₁^i.
```
All choices coincide modulo 2^d. For distinct i,l,
```
 v₂(F_i−F_l)=j+2r+2+v₂(i−l)=d+v₂(i−l).
```
Indeed an odd power preserves valuation 2 of R−1, and each squaring adds exactly one since R≡1 mod4. Thus the r choices give all b-bit lifts modulo 2^(d+b). This fails for the two C5 equal-H pairs above: their two Q values do not have equal valuation. This comparison concerns this particular digit rule, not all possible C5 gadgets.

The same F_i are *fixed units* modulo 147: modulo 49 the second term vanishes because i≥1, and modulo 3 we have F_i≡2h^r since r is even and j odd. Advance d by b, keeping d odd, until d≥t. No parameter other than i depends on the requested residue.

**Assemble and close.** Take the ordered join of the three low slots, every higher block and one fixed standalone B. Close the entire join in K_L, with L≥t the smallest such integer making the padded interior order even. The outer cone preserves the join count mod 2^t. It preserves it mod 49 as well, since the standalone B makes the join Q divisible by 49. Modulo 3 the cone doubles it by the parity identity in §1. All three effects are fixed unit multipliers on their respective registers.

To program the target, start each higher slot at i=1. Divide out its and the standalone B's odd H factors modulo 2^min(t,11), and their unit factors plus the closing multiplier modulo 147. Use the low table (lifting freely to 11 bits if necessary). Then fix the higher slots in increasing d. At each stage all other factors are odd, so the valuation identity gives exactly one lift at full block width, and at least one if the last block is truncated. Previous digits and all odd-modulus conditions stay fixed. All marked triangles are arc-disjoint, so any changes are attainable by individual score-preserving reversals.

Each higher block has 15r+j+2=13r+d=O(d) sites and writes b=log₂d+O(1) bits. The blocks below √t cost O(t) altogether and there are O(t/log t) later blocks. This proves the order bound, including the final O(t) spectators. In particular, this construction does not turn the modular choice into H equal to the input: the interior contains several huge compulsory positive factors, and the outer cone adds another positive term.

## 4. Exact finite replay

C++17, compile with optimization and assertions enabled. The first-site recurrence counts paths on every induced subset. The largest path-count bound used is 15!, and Q≤16·15! by allowing a cut in a permutation, so signed 64-bit arithmetic suffices. Product residues are reduced before the next multiplication.

```cpp
#include <bits/stdc++.h>
using namespace std;
using Z = long long;
using V = vector<int>;
using B = vector<V>;
const B C = {{0,1,2},{1,2,3},{3,4,5},{4,5,6},{6,7,0}};
const B P = {{0,1,2},{3,4,5},{6,7,8},{9,10,11},{6,9,12},
             {3,10,13},{4,7,14},{0,11,14},{1,8,13},{2,5,12}};
const V D = {12,12,12,2,6,10,8,7,8,4,2,4,10,2,6};
int pc(int m){ return __builtin_popcount(m); }
int at(int m){ return __builtin_ctz(m); }
int bin(int a){ return a*(a-1)/2; }
V forced(const B &T,int b,int n){
    V a(n);
    for(int k=0;k<(int)T.size();++k) for(int j=0;j<3;++j){
        int x=T[k][j],y=T[k][(j+1+((b>>k)&1))%3];
        if(a[y]>>x&1) return {};
        a[x]|=1<<y;
    }
    return a;
}
V freepairs(const V &a){
    int n=a.size(); V f(n);
    for(int i=0;i<n;i++)for(int j=0;j<n;j++)
        if(i!=j && !(a[i]>>j&1) && !(a[j]>>i&1)) f[i]|=1<<j;
    return f;
}
using Bank = set<pair<V,int>>;
Bank opt(const B &T,int n,int cost){
    Bank sol; int best=INT_MAX, N=1<<n;
    for(int b=0;b<(n==15?1:32);++b){
        auto a=forced(T,b,n); if(a.empty())continue;
        auto f=freepairs(a); V dp(N),s(n);
        for(int m=1;m<N;m++)for(int t=m;t;t&=t-1){
            int i=at(t),d=pc(a[i])+pc(f[i]&m);
            dp[m]=max(dp[m],bin(d)+dp[m^(1<<i)]);
        }
        int c=n*(n-1)*(n-2)/6-dp[N-1];
        if(c>best)continue;
        if(c<best){ sol.clear(); best=c; }
        function<void(int,int)> go=[&](int m,int prev){
            if(!m){sol.emplace(s,b);return;}
            for(int t=m;t;t&=t-1){
                int i=at(t),d=pc(a[i])+pc(f[i]&m),r=m^(1<<i);
                if(prev>=0 && (d>s[prev] || (d==s[prev] && i<prev)))continue;
                if(dp[m]!=bin(d)+dp[r])continue;
                s[i]=d; go(r,i);
            }
        };
        go(N-1,-1);
    }
    assert(best==cost);return sol;
}
void orbit(const Bank &a){
    B v,e;
    for(int i=0;i<5;i++)for(int j=i+1;j<5;j++)v.push_back({i,j});
    for(int i=0;i<10;i++)for(int j=i+1;j<10;j++)
        if(pc((1<<v[i][0])|(1<<v[i][1])|(1<<v[j][0])|(1<<v[j][1]))==4)
            e.push_back({i,j});
    for(int i=0;i<10;i++){
        V star;for(int j=0;j<15;j++)if(e[j][0]==i||e[j][1]==i)star.push_back(j);
        assert(star==P[i]);
    }
    auto act=[](const B& x,const V& p){
        V perm;
        for(auto r:x){
            for(int& i:r)i=p[i];
            sort(r.begin(),r.end());
            perm.push_back(find(x.begin(),x.end(),r)-x.begin());
        }
        return perm;
    };
    Bank out; V p={0,1,2,3,4};
    do{
        V s;
        for(int i:act(e,act(v,p)))s.push_back(D[i]);
        out.emplace(s,0);for(int& i:s)i=14-i;out.emplace(s,0);
    }while(next_permutation(p.begin(),p.end()));
    assert(out==a && a.size()==240);
}
using Pair = pair<Z,Z>;
Pair countHQ(const B& T,const V& s,int b,bool extra=false){
    int n=s.size(),N=1<<n;
    auto a=forced(T,b,n); assert(!a.empty());auto f=freepairs(a);
    for(int i=0;i<n;i++)for(int t=f[i];t;t&=t-1){
        int j=at(t);assert(s[i]!=s[j]); if(s[i]>s[j])a[i]|=1<<j;
    }
    for(int i=0;i<n;i++)assert(pc(a[i])==s[i]);
    if(extra){assert(f[0]>>12&1);a[0]^=1<<12;a[12]^=1;}
    static Z dp[32768][15],h[32768];h[0]=1;
    for(int m=1;m<N;m++){
        h[m]=0;
        for(int t=m;t;t&=t-1){
            int i=at(t),r=m^(1<<i); Z z=!r;
            for(int u=r&a[i];u;u&=u-1)z+=dp[r][at(u)];
            h[m]+=dp[m][i]=z;
        }
    }
    Z q=0;for(int m=0;m<N;m++)q+=h[m]*h[N-1-m];
    return {h[N-1],q};
}
bool prime(Z n){if(n<2)return false;for(Z d=2;d*d<=n;d++)if(n%d==0)return false;return true;}
int main(){
    auto a=opt(C,8,10);assert(a.size()==480);
    map<Z,set<Z>> c,p;
    for(auto [s,b]:a){auto [h,q]=countHQ(C,s,b);c[h].insert(q);}
    for(auto [h,z]:c){cout<<h<<":";for(Z q:z)cout<<" "<<q;cout<<"\n";}
    V s={5,5,6,4,1,2,2,3};
    assert(a.count({s,0})&&a.count({s,16}));
    assert(countHQ(C,s,0).first==155 && countHQ(C,s,16).first==157);
    orbit(opt(P,15,45));
    vector<Pair> val; set<int> r,seed;
    const int M=2048*147;
    for(int b=0;b<1024;b++){
        auto w=countHQ(P,D,b);auto [h,q]=w;
        val.push_back(w);p[h].insert(q);r.insert(h%256);seed.insert((h+2*q)%M);
    }
    int np=0,n7=0;
    assert(p.size()==777 && p.begin()->first==1232087 && p.rbegin()->first==3654753);
    for(auto [h,z]:p){
        assert(z.size()==1 || h==1749563);assert(!p.count(h+2));
        np+=prime(h);n7+=h%7==0 && prime(h/7);
    }
    assert(np==96 && n7==22 && r.size()==127 && !r.count(63));
    assert(val[267]==Pair(1749563,95900164) && val[298]==Pair(1749563,95978260));
    assert(val[934].first==2228135 && val[902].first==2228139);
    assert(val[848].first==1248953 && val[353].first==1337231);
    assert(countHQ(P,D,348,true).first==1322341);
    assert(countHQ(P,D,380,true).first==1322343);
    V x={1};
    for(int i=0;i<3;i++){
        vector<bool> seen(M); V y;
        for(Z t:x)for(Z u:seed){
            int v=t*u%M;if(!seen[v]){seen[v]=1;y.push_back(v);}
        }
        x.swap(y);cout<<x.size()<<"\n";
    }
    assert(x.size()==M/2);
    for(int t:x)assert(t&1);
}
```
