# Erdős 366: a computer-assisted deduction with a separate 30-modulus certificate

**Conclusion using the Nam–Nam reduction: no positive powerful integer has a cube-full successor.** This is an independent check of the two inputs to Nathan Dae Hyun Nam and Brandon Yoonsu Nam, *Erdős Problem 366: a formal reduction to the Chebotarev density theorem and a finite computation*, Hexagon 2612.09075v3, Theorem 1.1. It is not an independent reconstruction of their spectral-height argument. I used their [formal implication](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/lean/src/SK1894End.lean), not the general height inequality as an additional conjecture. The analytic input below is ordinary mathematics and the finite input is a new external computation. I have not rebuilt the authors' Lean import closure, and this file does **not** claim an end-to-end kernel proof.

**What differs from the earlier [fourth-program replay](https://github.com/eliottcassidy2000/each-problem/commit/886eff953ac08e804bff7862c455f4874229385f).** I generated the rows afresh, scanned the literal cube table by third differences once per small prime, transposed incidences to the rows, and excluded all remaining cases using two-bit images on a fixed list of small moduli. No exact square or cube root of a residual is needed. The same necessary test is used on even the shortest rows, and the full cube row is included. The fifth-root observation and the domain belong to the [original search](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/docs/search-note.md). This note gives the complete code and a separate positive-control experiment.

## 1. What is imported

The endpoint is `Erdos366.Skeleton.Neutral.upward2Spectral1894`. Its two inputs are [Spectral96](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/lean/src/SK139Prime.lean) and [Predecessors200](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/lean/src/FinishDirect.lean), the latter under an [abbreviation](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/lean/src/Erdos366Paper.lean). The same wrapper defines the negation of existence using [Nat.Full](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/lean/src/Finish93.lean#L33): for every prime divisor p the indicated power of p divides the number. The input n is strictly positive; the cube-full condition is on **n+1**.

## 2. Fixed-field prime estimate

Fix the field F first; write $G=\operatorname{Gal}(F/\mathbb Q)$, $d=|G|>1$. At each unramified rational prime p all residue degrees f coincide and the $d/f$ places form one transitive G-set. The map sending a place to its arithmetic Frobenius is equivariant for conjugation, so all elements of its image class $C_p$ occur equally often. Thus the exact coefficient in the definition is
$$w_S(p)=|S\cap C_p|/|C_p|,$$
zero at ramified primes. This works even for non-conjugation-invariant S; using a geometric Frobenius convention just inverts classes.

Apply [Das–Kadiri–Ng, Corollary 1.4, (1.21)](https://arxiv.org/html/2508.09480v1) to $F/\mathbb Q$. For each class C, the unramified prime-power log sum is
$$\frac{|C|}{d}X+O_F(X\exp(-a\sqrt{\log X}))\quad(X\ge2),\qquad a=0.23/\sqrt d.$$
Indeed the exceptional term if present is absorbed because for $s=\sqrt{\log X}$ and fixed $\beta<1$ in $(0,1)$ one has $-(1-\beta)s^2+as\le a^2/(4(1-\beta))$. The excluded initial real interval is bounded for this fixed F. Powers of exponent at least two together cost at most $\sqrt X\log X$, within the same error. Sum the resulting prime-only estimates with multipliers $|S\cap C|/|C|$. The main coefficient is $\mu=|S|/d$ and constants work simultaneously for all subsets because the group is finite. This proves more than the required full-set and singleton cases.

Set $E(x)=\sum_{p\le x}w_S(p)\log p-\mu x$. On $(u,v]$, $2\le u\le v$, the error in the weighted reciprocal-prime sum after subtracting $\mu\log(v/u)$ is
$$ E(v)/v-E(u)/u+\int_u^v E(t)t^{-2}\,dt.$$
The integral in absolute value is bounded by a field constant times $2(1+a\sqrt{\log u})e^{-a\sqrt{\log u}}/a^2$. Each endpoint correction costs at most $\log p/p$ for $p\ge u$, also $O_F(e^{-(a/2)\sqrt{\log u}})$. This includes a singleton interval. Taking the smaller exponent $a/2$ in both estimates discharges Spectral96; no GRH or uniform exceptional-zero gap is used.

## 3. The finite certificate

For every positive $x,y,z$ with squarefree $yz$ let
$$K=y^4z^5,\quad b=Kx^3-1,\quad W=x^6 y^{11}z^{16}=(b+1)^2 y^3 z^6.$$
Use only $b>0$ and $W\le 2^{200}$, with **no** coprimality restriction on x. Thus $b<2^{100}$. The row generator marks multiples of every square and requires $\gcd(y,z)=1$. Per row it takes $X=\lfloor (2^{200}/(y^{11}z^{16}))^{1/6}\rfloor$ with integer checks on both sides. Put $L=\lfloor(KX^3-1)^{1/5}\rfloor$.

For each prime $p\le L$:

* If $p\mid K$ there is no hit. Otherwise list all $1\le r<p$ with $r^3\equiv K^{-1}\pmod p$, ignoring $r>X$. The triple of forward differences of $r^3$ starts at 1,6,6 at r=0. Thus one pass over r serves every relevant row, even for primes with three roots.
* On $x=r+tp$ we have $b/p\equiv g+3Kr^2 t\bmod p$, where $g=(Kr^3-1)/p\bmod p$. For $p\ne3$ the unique lift satisfies $3t\equiv-rg\bmod p$; for 3, either the whole progression lifts or none does. Add 1 on a hit and subtract 1 on its lift. A positive final byte witnesses valuation exactly one. The all-lift case is recorded without changing the byte.
* When the byte is zero, divide out all copies of the primes on its lift lists. The remaining Q has no prime divisor at most L. If b were powerful, so would Q be. Since $Q<(L+1)^5$, Q has at most four prime factors with multiplicity. Hence Q would be 1, a square or a cube: the only nonempty allowed multiplicity patterns are 2, 3, 4, and 2+2.

For modulus m store **two bits** at each residue: whether it occurs among the squares and whether it occurs among the cubes. Start at 3 and take bitwise AND at Q over successive moduli. Reaching zero disproves both possibilities; a nonzero result would mean *unresolved*, not a hit. The witnesses for nonsquare and noncube need not be the same modulus. The run supplied 80 primes congruent to 1 modulo 6, but **no residual needed more than the first 30**, ending at 313. Equivalently, these 4,404 two-bit entries suffice, or a packed table of 1,101 bytes before offsets. This is the terminal lookup table only, not the size of the whole computation.

## 4. Run and checks

Python 3.12.16 and g++ 14.2.0 on x86-64 Linux; assertions enabled. Save the three code blocks below under their indicated names.

```sh
python3 make111.py > rows111
g++ -O3 -std=c++17 -fopenmp -Wall test111.cpp -o test111
OMP_NUM_THREADS=7 ./test111 < rows111
OMP_NUM_THREADS=2 python3 controls111.py
```

The completed full run (118.970 seconds wall time for the compiled check) returned:

```
350481 rows 391113 jobs ready
total 21526908667, residuals 1479554789, maximum moduli 30, unresolved 0
```

The row-file SHA-256 was `6633b783916b2966473af6ac0bc9d4721cf984565f022386706e0e000832c11c`. The counters agree with the other full sieve for the number of inputs and residuals; the number of jobs is different by design. The Python row file uses unbounded integers. In the checker K times any tested cube is at most 2^100, including every retained root representative. The local p-products are below 2^40, the auxiliary first differences are reduced on every step, positive row abscissae are below 2^34, and within-job indices are below 2^19. Even just before subtracting a lift there are at most 100 different prime hits per positive b; hence bytes cannot wrap. The prime and job loops write disjoint output slots; the transpose is serial. The 3-case sentinel uses step 3, never step 9, when every hit lifts.

For a separate check, use all coefficients K from 1 to 100 and x from 1 to 128, omitting b=0 and using blocks of 37. Compare the surviving pairs with direct generation of all powerful numbers as squares times cubes up to the maximum (every exponent at least two is a sum of twos and threes). The checker returned 23 unresolved pairs out of 12,799 and the independent generation returned exactly the same 23, with symmetric difference zero. A genuine powerful number must remain unresolved, as this control shows. Completeness of the modular exclusions is an observed fact on the main finite domain, not a universal power-recognition theorem.

**Deduction.** The zero unresolved count with exhaustive coverage proves the finite premise by computation. Section 2 establishes the analytic premise. Applying the cited Nam–Nam implication gives the negative answer for all positive n. The finite code, the analytic derivation, and the invocation of the published implication have different verification boundaries. A kernel-only proof would still have to internalize both premises.

### make111.py

```python
# Python 3. Only integer arithmetic.
import math
B=1<<200
Y=1
while (Y+1)**11<=B: Y+=1
sf=bytearray([1])*(Y+1)
for i in range(2,math.isqrt(Y)+1):
    for j in range(i*i,Y+1,i*i): sf[j]=0
def root(v,d):
    r=0
    for j in reversed(range((v.bit_length()+d-1)//d)):
        if (r+2**j)**d<=v:r+=2**j
    assert r**d<=v<(r+1)**d
    return r
rows=[]
for z in range(1,root(B,16)+1):
    if not sf[z]:continue
    for y in range(1,Y+1):
        w=y**11*z**16
        if w>B:break
        if sf[y] and math.gcd(y,z)==1:
            x=root(B//w,6)
            L=root(x**3*y**4*z**5-1,5)
            rows.append((L,x,y,z))
for row in sorted(rows,reverse=True):print(*row)
```

### test111.cpp

```cpp
// g++ -O3 -std=c++17 -fopenmp check.cpp -o check
#include <algorithm>
#include <cassert>
#include <cstdio>
#include <vector>
#include <cstdint>
#include <omp.h>
using namespace std;
using Z=__uint128_t;
using U=uint64_t;
constexpr int H=1<<20, W=1<<19;
struct Row {int L; U X; int y,z; Z K;};
struct Hit {int i,r;};
struct Rule {int p,r; U lift;}; // 0: no lift; UINT64_MAX: all lifts
struct Task {int i; U a;};
vector<Row> rows;
vector<int> primes;
vector<vector<Hit>> listp;
vector<vector<Rule>> R;
vector<Task> jobs;
vector<vector<unsigned char>> masks;
int powmod(U a,int n,int p){
    U b=1;
    while(n){if(n&1)b=b*a%p; a=a*a%p;n>>=1;}
    return b;
}
void init(){
    int L,y,z;unsigned long long X;
    while(scanf("%d%llu%d%d",&L,&X,&y,&z)==4){
        assert(L<H && L>0 && X && (rows.empty()||L<=rows.back().L));
        Z K=Z(y)*y*y*y*z*z*z*z*z;
        assert(K*X*X*X<=(Z(1)<<100));
        rows.push_back({L,X,y,z,K});
    }
    assert(feof(stdin) && rows.size()==350481);
    vector<bool> used(H);
    for(int p=2;p<H;p++)if(!used[p]){
        primes.push_back(p);
        for(int j=p+p;j<H;j+=p)used[j]=true;
    }
    // 80 small moduli. Mark exactly the square and cube images.
    for(int p:primes)if(p%6==1 && masks.size()<80){
        vector<unsigned char> a(p);
        for(U x=0;x<(U)p;x++){a[x*x%p]|=1; a[x*x*x%p]|=2;}
        masks.push_back(a);
    }
    assert(masks.size()==80);
    R.resize(rows.size()); listp.resize(primes.size());
}
// For each p, compare the actual cube table to K^{-1} for all rows needing p.
void prepare(int ip){
    int p=primes[ip], m=0;
    while(m<(int)rows.size() && rows[m].L>=p)++m;
    if(!m)return;
    vector<int> head(p,-1),nxt(m);
    for(int i=0;i<m;i++){
        int k=rows[i].K%p;
        if(!k)continue;
        int t=powmod(k,p-2,p);
        assert(U(k)*t%p==1);
        nxt[i]=head[t];head[t]=i;
    }
    // c=r^3, d=3r^2+3r+1, f=6r+6 (mod p).
    int c=0,d=1,f=6%p;
    for(int r=1;r<p;r++){
        c+=d;if(c>=p)c-=p;
        d+=f;if(d>=p)d-=p;
        f+=6;if(f>=p)f%=p;
        for(int i=head[c];i>=0;i=nxt[i])
            if((U)r<=rows[i].X)listp[ip].push_back({i,r});
    }
}
void compile(){
    for(int ip=0;ip<(int)primes.size();ip++){
        U p=primes[ip];
        for(auto [i,r]:listp[ip]){
            Z b=rows[i].K*r*r*r-1;
            assert(b%p==0);
            U g=b/p%p, lift;
            if(p==3)lift=(g?0:UINT64_MAX);
            else{
                U t=(p-g*r%p)%p;
                while(t%3)t+=p;
                lift=r+p*(t/3);
                assert(lift<p*p);
            }
            R[i].push_back({int(p),r,lift});
        }
        vector<Hit>().swap(listp[ip]);
    }
    for(int i=0;i<(int)rows.size();i++)
        for(U a=1+(rows[i].K==1);a<=rows[i].X;a+=W)jobs.push_back({i,a});
}
int first(U a,U r,U p){return (r+p-a%p)%p;} // only used for p < H
U start(U a,U r,U p){return (r+p-a%p)%p;}
struct Result {U total=0,left=0,failed=0,deep=0;};
Result scan(Task job){
    int i=job.i;U a=job.a;
    auto &v=rows[i]; int n=min<U>(W,v.X-a+1);
    vector<unsigned char> cnt(n);
    struct Sq {U j,p;};vector<Sq> squares;
    for(auto t:R[i]){
        U p=t.p; int j=first(a,t.r,p);
        if(j>=n)continue;
        if(t.lift!=UINT64_MAX){
            for(int l=j;l<n;l+=p)++cnt[l];
            if(!t.lift)continue;
            U h=start(a,t.lift,p*p);
            if(h<(U)n){
                for(U l=h;l<(U)n;l+=p*p){assert(cnt[l]);--cnt[l];}
                squares.push_back({h,p});
            }
        } else squares.push_back({U(j),0}); // every third hit: p=3
    }
    vector<Z> q(n);
    Result out;out.total=n;
    for(int l=0;l<n;l++)if(!cnt[l]){
        U x=a+l;
        q[l]=v.K*x*x*x-1; assert(q[l]);++out.left;
    }
    for(auto s:squares){
        U p=s.p?s.p:3, step=s.p?p*p:3;
        for(U l=s.j;l<(U)n;l+=step)if(!cnt[l]){
            auto &b=q[l];assert(b%(p*p)==0);
            b/=p*p;
            while(b%p==0)b/=p;
        }
    }
    for(int l=0;l<n;l++)if(!cnt[l]){
        int can=3; U j=0;
        for(auto &m:masks){
            can&=m[q[l]%m.size()];++j;
            if(!can)break;
        }
        out.deep=max(j,out.deep);
        if(can){
            ++out.failed;
            fprintf(stderr,"unresolved %llu %d %d mask=%d\n",(unsigned long long)(a+l),v.y,v.z,can);
        }
    }
    return out;
}
int main(){
    init();
    #pragma omp parallel for schedule(dynamic,16)
    for(int ip=0;ip<(int)primes.size();ip++)prepare(ip);
    compile();
    fprintf(stderr,"%zu rows %zu jobs ready\n",rows.size(),jobs.size());
    vector<Result> counts(jobs.size());
    #pragma omp parallel for schedule(dynamic,1)
    for(int j=0;j<(int)jobs.size();j++)counts[j]=scan(jobs[j]);
    Result out;
    for(auto s:counts){out.total+=s.total;out.left+=s.left;out.failed+=s.failed;out.deep=max(out.deep,s.deep);}
    printf("total %lu, residuals %lu, maximum moduli %lu, unresolved %lu\n",out.total,out.left,out.deep,out.failed);
    assert(out.total==21526908667ULL && !out.failed);
}
```

### controls111.py

```python
from pathlib import Path
import subprocess, math
s=Path("test111.cpp").read_text()
s=s.replace("rows.size()==350481","rows.size()==100").replace("Z(y)*y*y*y*z*z*z*z*z","Z(y)").replace("out.total==21526908667ULL && !out.failed","out.total==12799").replace("W=1<<19","W=37")
Path("mini111.cpp").write_text(s)
subprocess.run("g++ -O2 -std=c++17 -fopenmp mini111.cpp -o mini111".split(),check=True)
data=[]
for k in range(1,101):
    v=k*128**3-1
    L=0
    while (L+1)**5<=v:L+=1
    data.append((L,128,k,1))
rows="".join("%d %d %d %d\n"%t for t in sorted(data,reverse=True))
a=subprocess.run(["./mini111"],input=rows,text=True,capture_output=True,check=True)
got={(int(x.split()[2]),int(x.split()[1])) for x in a.stderr.splitlines() if x.startswith('unresolved')}
p={i*i*j**3 for j in range(1,600) for i in range(1,math.isqrt(v//j**3)+1)}
ans={(k,x) for k in range(1,101) for x in range(1,129) if k*x**3-1 in p}
print(a.stdout, len(got),len(ans),len(got^ans))
assert ans==got
```
