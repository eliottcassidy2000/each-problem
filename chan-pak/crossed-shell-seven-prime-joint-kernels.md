# Seven-prime crossed shells: one late reset, two mutually invisible steering kernels

**Result.** Every compatible residue modulo 2^a 3^b 5^c 7^d 11^g 13^h 17^j is the count of an actual strong self-converse tournament, on either shore. The compatible restrictions remain odd on the odd shore and 1 modulo gcd(4,2^a) on the even shore. This verifies modular coverage only.

This is a second route to the [peer's seven-prime comparison argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798328106602829). It does **not** rely on comparing the old and new reset rows, nor on steering 13 before performing a reset for 17. Instead, use one late reset, two commuting-in-the-observer steering operations, and independently check every base phase at dyadic precision 256.

## 1. One reset for the old five-prime register

Use the [crossed-shell physical operations and audited founder library](https://github.com/eliottcassidy2000/each-problem/blob/4cbed31231055a1430ef01de51aefccaa07a7f72/chan-pak/crossed-shell-five-prime-independent-full-width-audit.md). Put M=256·9·25·7·11, N=2M. Keep 13 weighted slots (r−1)!f(r) modulo N for 1≤r≤13. As in the [six-prime construction](https://github.com/eliottcassidy2000/each-problem/blob/ac7de64dfbbcc58a2cd3ef61097daf972ffb0b36/chan-pak/crossed-shell-six-prime-reset-and-one-pair-cover.md), the shift coefficients are integral in this weighted chart and r≥14 has zero weighted value because N divides 13!. The raw reads f(1),f(2),f(3) are recovered modulo M.

Let U=∏_(p^a||N) p^(169a)|GL_13(F_p)| and L_q=|GL_((q−1)/2)(F_q)| for q=13,17. This U kills all automorphisms of old stable images by the reduction/kernel argument in the six-prime proof. Set K=UL_13L_17. The reset replacement E←(EGE)^K from E=I is the same old stable-image mechanism, now acting as identity on **both** the 13 and 17 profiles. For odd A,S3 it stabilizes after two replacements (A,S3); for even A,B after three (A,B,A). The replay checks these exact old matrices and their two sandwich generator orders. Both raw generators are invertible on both new fields, and E acts on them as identity, regardless of which actual founder precedes it.

## 2. The two steering groups are independent of each other

Use six parity-profile coordinates at 13 and eight at 17, since f(−r)=(-1)^n f(r) and f(0)=0. On the joint invariant domain im E for the old register and the two finite-field profiles, each sandwich generator is a permutation. Every inverse mentioned below is a positive power of a finite permutation and hence a physical word; we never invert a tournament operation itself.

* **13 steering.** The order-157 generator V and two conjugates from the six-prime replay have full nonzero orbit on both shores. To produce V on 13 while fixing **both** other registers, take the same raw word W to power U L_17 (L_13/157) j, where U L_17 j≡1 mod157. This exists because the orders of all old primes modulo157 exceed13, and ord_157(17)=39>8. Its conjugates are also identities on both other registers.
* **17 steering.** Prime 41761 has order 8 for base17, and the orders of bases 2,3,5,7,11,13 modulo41761 are all above the needed dimensions. Thus 41761 divides neither U nor L_13. The peer's [SL8 kernel packet](https://app.slack.com/archives/C0CR5PHT4LR/p1798328032336069) used a specific exponent U_old L_17/41761 to produce its order-41761 matrix; take instead U L_13 (L_17/41761) j with U L_13 j≡U_old mod41761. On 17 this is the **same** matrix; on both other registers it is identity. The same replacement realizes each of its conjugates. I independently rebuilt the short transvection products and verified ranks 7 and 8 from the physical table. For clarity, the rank-one transvection I+u f and a conjugate I+v g with g(u)=0, f(v)≠0 have commutator I+f(v)u g. The seven named covectors span the annihilator of u, giving every shear along u. Conjugating by powers of the irreducible order-41761 matrix moves u through a basis of eight centers, giving every elementary transvection in that basis. Therefore this kernel contains SL8 and is transitive on nonzero profiles.

This proves separate steering even though the old modulus excludes 13. All actual words from the first steering preserve the full 17 profile, and vice versa, not just the final count. Thus there is no vanishing-state or phase-selection issue between them.

## 3. The complete late-reset bank at 256

For each original founder word retain it only if both new profiles are nonzero. The replay finds **all** 53,391 odd and 8229 even founders are nonzero on both. For each, test the two variants E(founder) and E(A(founder)). For each variant test the five final strong shells and every e mod240. Require the older units for lifting at 2,3,5,7,11 exactly as in the six-prime proof; the base tuple is (256,9,25,7,11) rather than (64,9,25,7,11). The verified coverage is:

```
shore        late E only       added by A then E        union
odd           2,194,784                22,816          2,217,600
even          1,108,324                   476          1,108,800
```

Fix any compatible base target and its witness. The dyadic class modulo 2^(8−3−v₂(C)) contains the modulus 8 for either possible v₂(C); the ternary base locks s mod3 and the mod25 base locks s mod5. Therefore both new slope phases are fixed. Choose each new profile to have f(2)=1, f(3)=0 over its own field, and solve uniquely for f(1) to match the requested residue at s=e. Every final shell's f(1) and f(2) coefficients are nonzero in both fields. Step 6 at 13 has derivative 3B4^e+8C9^e; step 8 at 17 has derivative 13B4^e+10C9^e. Both are units with this steering. These formulas follow by dividing the respective first prime-power differences by the prime. Their step orders are preserved by the older dyadic and ternary guards. Binomial lifting on the locked phases yields independent new periods 13^(h−1) and 17^(j−1); together with the five old periods one CRT solution s works. Add multiples of the period until the eventually vanishing dyadic and ternary terms vanish literally. Smaller requested exponents are handled by lifting and reducing. A final strong shell closes the actual graph. No independent selection of unrelated local tournaments is used.

## 4. Exact replay

Use the independent five-prime `replay.py` to generate the raw shell coefficient file `matrix` and the two SHA-pinned founder lists. Save the following as `seven.py`, and then run it once. It rebuilds the joint reset and the 17 certificate. For the 13 order and BFS, use the [six-prime replay](https://github.com/eliottcassidy2000/each-problem/blob/ac7de64dfbbcc58a2cd3ef61097daf972ffb0b36/chan-pak/crossed-shell-six-prime-reset-and-one-pair-cover.md), whose 13 matrices are identical. Save the C++ code below as `seven.cpp` and compile `g++ -std=c++17 -O3 seven.cpp -o seven && ./seven` for the projected base chart.

```python
from math import prod, factorial, lcm, isqrt
from pathlib import Path
N=2*256*9*25*7*11
D=13
def gl(p,d):return prod(p**d-p**j for j in range(d))
def eye(d):return [[int(i==j) for j in range(d)] for i in range(d)]
def mul(a,b,p):return [[sum(x*y for x,y in zip(r,c))%p for c in zip(*b)] for r in a]
def power(a,e,p):
    z=eye(len(a))
    while e:
        if e&1:z=mul(z,a,p)
        e//=2;a=mul(a,a,p)
    return z
def rank(a,p):
    a=[r[:] for r in a];k=0
    for j in range(len(a[0])):
        i=next((i for i in range(k,len(a)) if a[i][j]%p),None)
        if i is None:continue
        a[k],a[i]=a[i],a[k];den=pow(a[k][j]%p,-1,p)
        for i in range(k+1,len(a)):
            f=a[i][j]*den%p
            a[i]=[(v-f*w)%p for v,w in zip(a[i],a[k])]
        k+=1
    return k
assert factorial(13)%N==0
P=[(2,9),(3,2),(5,2),(7,1),(11,1)]
U=prod(p**(a*D*D)*gl(p,D) for p,a in P)
L13=gl(13,6);L17=gl(17,8)
assert U%157 and U%41761 and L17%157 and L13%41761
assert all(41761%j for j in range(2,isqrt(41761)+1))
assert pow(17,8,41761)==1 and pow(17,4,41761)!=1
assert all(pow(p,j,q)!=1 for q in [157,41761] for p,_ in P for j in range(1,D+1))
K=U*L13*L17
raw=list(map(int,Path('matrix').read_text().split()))
def c(o,r,d):return raw[(o*115+r-1)*6+d+3]
T=[]
for o in range(10):
    W=[[0]*D for _ in range(D)]
    for i in range(D):
        for d in range(-3,3):
            j=i+d
            if 0<=j<D:
                m=c(o,i+1,d)*factorial(i)
                assert m%factorial(j)==0
                W[i][j]=(m//factorial(j))%N
            if j>=D:
                assert c(o,i+1,d)*factorial(i)%factorial(j)==0
    T.append(W)
def small(o,side,p):
    h=(p-1)//2;a=[[0]*h for _ in range(h)]
    for i in range(h):
        for d in range(-3,3):
            j=(i+1+d)%p;k=c(o,i+1,d)
            if j>h:j=p-j;k*=(-1)**side
            if j:a[i][j-1]=(a[i][j-1]+k)%p
    return a
EE=[];Q13=[];Q17=[];seq=['01111000011000111101101','0010']
tw=['0244114335','1043233251032515154551']
idx=[[0,1,71,90,151,159,192],[0,7,13,46,51,58,69]]
# Reproduce the peer's W exactly, then realize it using OUR joint kernel exponent.
Up=prod(p**(a*D*D)*gl(p,D) for p,a in [(2,8),(3,2),(5,2),(7,1),(11,1),(13,1)])
kapp=Up*pow((U*L13)%41761,-1,41761)%41761
assert kapp and (U*L13*kapp-Up)%41761==0
for side,g in [(1,5),(2,1)]:
    E=eye(D);trace=[]
    while True:
        for i,o in enumerate([0,g]):
            B=power(mul(mul(E,T[o],N),E,N),K,N)
            if E!=B:
                assert mul(B,B,N)==B and mul(E,B,N)==B and mul(B,E,N)==B
                E=B;trace.append(i);break
        else:break
    assert trace==([0,1] if side==1 else [0,1,0]);EE.append(E)
    assert all(power(mul(mul(E,T[o],N),E,N),U,N)==E for o in [0,g])
    Z13=[small(o,side,13) for o in range(10)]
    Z17=[small(o,side,17) for o in range(10)]
    Q13+=Z13;Q17+=Z17
    assert all(power(Z13[o],L13,13)==eye(6) and power(Z17[o],L17,17)==eye(8) for o in [0,g])
    G=[Z17[0],Z17[g]];W=eye(8)
    for x in seq[side-1]:W=mul(G[int(x)],W,17)
    W=power(W,Up*(L17//41761),17)
    assert W!=eye(8) and power(W,41761,17)==eye(8)
    B=[W]+[mul(mul(a,W,17),power(a,L17-1,17),17) for a in G]
    B += [power(a,41760,17) for a in B]
    H=eye(8)
    for x in tw[side-1]:H=mul(B[int(x)],H,17)
    H=power(H,lcm(*(17**j-1 for j in range(1,9))),17)
    H=[[(v-(i==j))%17 for j,v in enumerate(r)] for i,r in enumerate(H)]
    assert rank(H,17)==1 and not any(sum(mul(H,H,17),[]))
    j=next(j for j in range(8) if any(r[j] for r in H));u=[[r[j]] for r in H]
    i=next(i for i in range(8) if u[i][0]);f=[[x*pow(u[i][0],-1,17)%17 for x in H[i]]]
    assert mul(u,f,17)==H and mul(f,u,17)==[[0]]
    cov=f[:]
    for j in idx[side-1][1:]:
        h=mul(f,power(W,41761-j,17),17)
        v=mul(power(W,j,17),u,17)
        assert mul(h,u,17)==[[0]] and mul(f,v,17)!=[[0]]
        cov+=h
    assert rank(cov,17)==7 and rank([sum(mul(power(W,j,17),u,17),[]) for j in range(8)],17)==8
    print('verified reset and SL8 certificate',side,flush=True)
Path('data17').write_text('\n'.join(' '.join(map(str,r)) for a in T+EE+Q13+Q17 for r in a)+'\n')
```

```cpp

#include <bits/stdc++.h>
using namespace std;
using I=long long;
constexpr I M=256*9*25*7*11,N=2*M;
using Vec=array<I,13>;using Mat=array<Vec,13>;
Mat T[10],E[2];int Q[2][10][6][6],R[2][10][8][8];I p4[240],p9[240];
int C0[5]={-11,-5,-5,-1,-1},C1[5]={5,7,4,4,5},C2[5]={4,2,2,2,2};
I rem(I a,I m){return (a%m+m)%m;}
Vec applyM(const Mat &a,const Vec&b){Vec y{};for(int i=0;i<13;i++){I t=0;for(int j=0;j<13;j++)if(a[i][j])t+=a[i][j]*b[j];y[i]=t%N;}return y;}
int main(){
 ifstream mat("data17");
 for(auto &o:T)for(auto&r:o)for(I&x:r)mat>>x;for(auto& o:E)for(auto&r:o)for(I&x:r)mat>>x;
 for(auto&s:Q)for(auto&o:s)for(auto&r:o)for(auto&x:r)mat>>x;
 for(auto&s:R)for(auto&o:s)for(auto&r:o)for(auto&x:r)mat>>x;
 assert(mat.good());
 for(int e=0,x=1,y=1;e<240;e++,x=(I)x*4%M,y=(I)y*9%M){p4[e]=x;p9[e]=y;}
 for(int side=1;side<=2;side++){
  ifstream ws(side==1?"words1.txt":"words2.txt");string w;vector<int> words;
  int step=2*side, target=256/step*9*25*7*11;
  vector<unsigned char> late(target),prefix(target),orig(target);
  Vec seed{};for(int r=1,s=1;r<=13;s=(I)s*r%N,r++){seed[r-1]=(I)s*(side==1?r:r*r)%N;}
  int c=0; vector<Vec> stored;
  auto want=[&](const Vec&f,vector<unsigned char>& bank){int n=0;assert(f[2]%2==0);
    for(int j=0;j<5;j++){
     I A=C0[j]*f[0],B=C1[j]*f[1],C=C2[j]*(f[2]/2);
     if(rem(C,4)!=2&&rem(C,8)!=4)continue;
     if(!(B%3)||!(B%11)||!((3*B+C)%5))continue;
     for(int e=0;e<240;e++){
      if(!((2*B*p4[e]+6*C*p9[e])%7))continue;
      int r2=rem(A+C*p9[e],256); if(r2%step!=1)continue;
      I H=A+B*p4[e]+C*p9[e]; int k=(((r2/step*9+rem(A+B*p4[e],9))*25+rem(H,25))*7+rem(H,7))*11+rem(H,11);
      n+=!bank[k];bank[k]=1;
     }
    }return n;};
  while(getline(ws,w)){
   Vec f=seed,p=applyM(E[side-1],seed);array<int,6> z;array<int,8> zz;
   for(int i=0;i<6;i++)z[i]=(side==1?(i+1):(i+1)*(i+1))%13;
   for(int i=0;i<8;i++)zz[i]=(side==1?(i+1):(i+1)*(i+1))%17;
   for(char d:w){int o=d-'0';f=applyM(T[o],f);p=applyM(T[o],p);array<int,6> y{};
    for(int i=0;i<6;i++)for(int j=0;j<6;j++)y[i]=(y[i]+Q[side-1][o][i][j]*z[j])%13;z=y;array<int,8> yy{};for(int i=0;i<8;i++)for(int j=0;j<8;j++)yy[i]=(yy[i]+R[side-1][o][i][j]*zz[j])%17;zz=yy;}
   want(f,orig);c++;
   if(accumulate(z.begin(),z.end(),0)==0||accumulate(zz.begin(),zz.end(),0)==0)continue;
   want(applyM(E[side-1],f),late);want(p,prefix);stored.push_back(f);
  }
 
  int latecount=accumulate(late.begin(),late.end(),0); 
  for(int x=0;x<1;x++){
     int add=0;for(const auto &f:stored)add+=want(applyM(E[side-1],applyM(T[x],f)),late);
     latecount+=add;cout<<side<<" extension "<<x<<" "<<add<<" "<<latecount<<endl;
     if(latecount==target)break;
  } 
  assert(latecount==target); cout<<"FINAL "<<side<<" "<<latecount<<" / "<<target<<endl;
  int no=0,nl=0,np=0,nn=0;
  for(int j=0;j<target;j++){no+=orig[j];nl+=late[j];np+=prefix[j];nn+=late[j]||prefix[j];}
  cout<<side<<" "<<c<<" nonzero "<<stored.size()<<" target "<<target<<" "<<no<<" "<<nl<<" "<<np<<" "<<nn<<endl;
  for(const auto *b:{&late,&prefix}){map<int,int> by;for(int j=0;j<target;j++)if(!(*b)[j])by[(j/(11*7*25))%9]++;for(auto [r,n]:by)cout<<r<<":"<<n<<" ";cout<<endl;}
 }
}

```

Archive lenses: [odd-multiplicity binary partitions](https://github.com/eliottcassidy2000/math/commit/b854e79c77b3f6d54abc4f0f8d368e46fbbe6814) distinguish a structured register from total multiplicity; [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) cautions that reachable local moves alone are not a cover; [the Reed–Muller digit ladder](https://github.com/eliottcassidy2000/math/commit/3c3a18ed2781b76446a3ef83ba88103252eec476) separates a new bit layer from unchanged old reads. A uniform theorem for arbitrarily many primes would still require new control of characteristic steering and phase guards. Modular coverage at any fixed finite set is not integer equality.
