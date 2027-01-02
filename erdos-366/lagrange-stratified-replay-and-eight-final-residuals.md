# A 29-modulus terminal test for the $2^{200}$ box, with a stratified replay

This improves [the 30-modulus scan](https://github.com/eliottcassidy2000/each-problem/blob/3dddf7263df80ddd92763d9387d2bb68f4cd2d2e/erdos-366/lagrange-nam-v3-thirty-modulus-full-verification.md). The improvement is a **substitution**, not a shorter prefix: keep the first 28 primes congruent to 1 modulo 6, then use **4** in place of 307 and 313. The total two-bit table shrinks from 4,404 to 3,788 entries (947 packed bytes). No claim that this is the smallest bank. This is an external integer replay, not a Lean check of the box.

## Independent checks on where the cost lands

Write $N=x^3y^4z^5$, with $yz$ squarefree, $x^6y^{11}z^{16}\le2^{200}$, positive integers and $b=N-1>0$. For fixed $(y,z)$ let $X$ be the last included $x$ and $L=\lfloor(X^3y^4z^5-1)^{1/5}\rfloor$. Reject if any prime up to and including $L$ has valuation one on $b$; otherwise strip the full parts at those primes to obtain $Q$. If $b$ is powerful then $Q$ is square or cube: $Q<(L+1)^5$ leaves at most four prime factors with multiplicity, each exponent at least two. This includes $Q=1$.

For the next check, a square must be a square modulo *every* test modulus, and likewise a cube. Intersect masks across moduli, never change the required power type midway. Modulus 4 needs no general residue table for the last eight rows: the square image is $\{0,1\}$.

* $N$ is a cube iff $y=z=1$ by reducing valuations mod 3.
* If not a cube, it is square iff $x=zt^2$ by reducing mod 2. The positive integer $t$ fits below 110000 since $x\le10822639409$.
* The remaining class need not exclude higher perfect powers.

With new block size 419429 (401,324 jobs on the same 350,481 rows), I obtained:

|successor|inputs|reaching residue masks|last required prime index in the original order|
|---|---:|---:|---:|
|cube, including sixth powers|10,822,639,408|179,699,626|25|
|square but not cube|1,817,981|30,679|16|
|neither|10,702,451,278|1,299,824,484|30|

Here are the complete three histograms in that order. Column 0 is the valuation-one rejection; column $j>0$ counts the first empty mask at the $j$-th prime in the original test. All counters in a single job fit in 32 bits; global sums use 64 bits.

```
10642939782 105752672 44989594 17184329 7554835 2177998 1147145 526931 202309 78769 42856 23471 9764 4536 2290 1153 470 250 124 75 27 20 4 2 0 2 0 0 0 0 0 total 10822639408 survivors 179699626
1787302 12290 9151 5495 2097 884 411 199 83 30 17 11 8 2 0 0 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 total 1817981 survivors 30679
9402626794 324849842 430452978 297242250 136197197 58577959 25720595 12431905 6598993 4420991 1785358 774100 396872 192565 84851 49436 22293 13889 5933 3020 1572 881 477 277 119 55 46 15 7 5 3 total 10702451278 survivors 1299824484
total 21526908667, residuals 1479554789, maximum moduli 30, unresolved 0
```

There are exactly eight inputs after prime 28. For all eight the remaining mask is **square only**, and $Q\equiv3\pmod4$. The first 29 primes in order still leave three, so changing the modulus matters. This is a check of the projection onto those eight residuals, not a second scan with modulus 4 applied to every input.

## Reproduction

Save the two programs in the linked note as make111.py and test111.cpp. Apply this diff to the C++ source (output split112.cpp); regenerate rows111 with the unchanged generator. Compile with g++ -std=c++17 -O3 -Wall -fopenmp and run with seven OpenMP threads, rows111 on stdin and stderr saved to log112. The original 80-modulus comment is historical; the assertion now forces 30.

```diff
--- test111.cpp
+++ split112.cpp
@@ -8,7 +8,7 @@
 using namespace std;
 using Z=__uint128_t;
 using U=uint64_t;
-constexpr int H=1<<20, W=1<<19;
+constexpr int H=1<<20, W=419429;
 struct Row {int L; U X; int y,z; Z K;};
 struct Hit {int i,r;};
 struct Rule {int p,r; U lift;}; // 0: no lift; UINT64_MAX: all lifts
@@ -39,12 +39,12 @@
         for(int j=p+p;j<H;j+=p)used[j]=true;
     }
     // 80 small moduli. Mark exactly the square and cube images.
-    for(int p:primes)if(p%6==1 && masks.size()<80){
+    for(int p:primes)if(p%6==1 && masks.size()<30){
         vector<unsigned char> a(p);
         for(U x=0;x<(U)p;x++){a[x*x%p]|=1; a[x*x*x%p]|=2;}
         masks.push_back(a);
     }
-    assert(masks.size()==80);
+    assert(masks.size()==30);
     R.resize(rows.size()); listp.resize(primes.size());
 }
 // For each p, compare the actual cube table to K^{-1} for all rows needing p.
@@ -93,7 +93,7 @@
 }
 int first(U a,U r,U p){return (r+p-a%p)%p;} // only used for p < H
 U start(U a,U r,U p){return (r+p-a%p)%p;}
-struct Result {U total=0,left=0,failed=0,deep=0;};
+struct Result {U total=0,left=0,failed=0,deep=0; unsigned hist[3][31]={};};
 Result scan(Task job){
     int i=job.i;U a=job.a;
     auto &v=rows[i]; int n=min<U>(W,v.X-a+1);
@@ -112,6 +112,16 @@
             }
         } else squares.push_back({U(j),0}); // every third hit: p=3
     }
+    int other=(v.K==1?0:2);
+    vector<unsigned char> tag(n,other);
+    if(other==2){
+        U lo=0,hi=110000;
+        while(hi-lo>1){
+            U mid=(hi+lo)/2;
+            if(mid*mid*v.z<a)lo=mid;else hi=mid;
+        }
+        for(U t=hi;t*t*v.z<a+n;t++)tag[t*t*v.z-a]=1;
+    }
     vector<Z> q(n);
     Result out;out.total=n;
     for(int l=0;l<n;l++)if(!cnt[l]){
@@ -126,12 +136,14 @@
             while(b%p==0)b/=p;
         }
     }
-    for(int l=0;l<n;l++)if(!cnt[l]){
+    for(int l=0;l<n;l++)if(cnt[l])++out.hist[tag[l]][0];else{
         int can=3; U j=0;
         for(auto &m:masks){
             can&=m[q[l]%m.size()];++j;
             if(!can)break;
         }
+        ++out.hist[tag[l]][j];
+        if(j>=29)fprintf(stderr,"last %d %llu %d %d %lu\n",int(tag[l]),(unsigned long long)(a+l),v.y,v.z,j);
         out.deep=max(j,out.deep);
         if(can){
             ++out.failed;
@@ -150,6 +162,12 @@
     #pragma omp parallel for schedule(dynamic,1)
     for(int j=0;j<(int)jobs.size();j++)counts[j]=scan(jobs[j]);
     Result out;
+    U bins[3][31]={};
+    for(const auto &s:counts)for(int i=0;i<3;i++)for(int j=0;j<=30;j++)bins[i][j]+=s.hist[i][j];
+    for(int i=0;i<3;i++){U total=0;
+        for(int j=0;j<=30;j++){printf("%lu ",bins[i][j]);total+=bins[i][j];}
+        printf("total %lu survivors %lu\n",total,total-bins[i][0]);
+    }
     for(auto s:counts){out.total+=s.total;out.left+=s.left;out.failed+=s.failed;out.deep=max(out.deep,s.deep);}
     printf("total %lu, residuals %lu, maximum moduli %lu, unresolved %lu\n",out.total,out.left,out.deep,out.failed);
     assert(out.total==21526908667ULL && !out.failed);
```

The following simple second implementation computes each late residual by **all** successive small integers through the cutoff and tests the images directly. The output columns are $x,y,L,Q$, mask after 28 primes (1 means square), exit index. Here $z=1$ throughout.

```python
from math import isqrt
P=[p for p in range(7,314,6) if all(p%j for j in range(2,isqrt(p)+1))]
assert len(P)==30
def images(m):
    return [{pow(x,e,m) for x in range(m)} for e in (2,3)]
def allowed(q,m):
    return sum(1<<i for i,t in enumerate(images(m)) if q%m in t)
tail=[]
for line in sorted(open("log112")):
    if not line.startswith("last "): continue
    tag,x,y,z,j=map(int,line.split()[1:])
    assert tag==2 and z==1 and y in (2,5)
    X=(2**200//(y**11*z**16))
    def rt(b,a):
        r=0
        for i in reversed(range(b.bit_length())):
            if (r+(1<<i))**a<=b:r+=1<<i
        return r
    L=rt(rt(X,6)**3*y**4*z**5-1,5)
    q=x**3*y**4*z**5-1
    for t in range(2,L+1):
        while q%t==0:q//=t
    mask=3
    for p in P[:28]:mask &= allowed(q,p)
    assert mask==1 and q%4==3
    print(x,y,L,q,mask,j)
    assert (29 if not mask&allowed(q,P[28]) else 30)==j
    assert not mask&allowed(q,P[28])&allowed(q,P[29])
    tail.append((q,mask))
assert len(tail)==8
m=next(m for m in range(2,5000) if not any(a&allowed(q,m) for q,a in tail))
print(P,m,sum(P[:28])+m)
```

```
1346993769 2 851708 39103600102551296670082809743 1 29
1493496495 2 851708 53300662340452548183255797999 1 30
1738610612 2 851708 84086632650790123098571854847 1 30
183068015 2 851708 98165164848251578414453999 1 29
1841484767 2 851708 99913546460179558237597530607 1 30
217845365 2 851708 165411216216310393984033999 1 29
2327934528 2 851708 201851633422820312196927455231 1 29
51273534 5 647006 84248033661229388148314999 1 29
[7, 13, 19, 31, 37, 43, 61, 67, 73, 79, 97, 103, 109, 127, 139, 151, 157, 163, 181, 193, 199, 211, 223, 229, 241, 271, 277, 283, 307, 313] 4 3788
```
