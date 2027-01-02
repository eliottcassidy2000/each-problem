# Signed Pocklington menus and adaptive factor-free ray lifting: 24737 through 10^40, or 10^50 with E

**Result.** Every finite covering period M for k=24737 exceeds 10^40, without any mandatory-divisor premise. If E=2^12·3^6·541^3=472801963659264 divides M, as in the separately reported sibling-depth certificates, then M>10^50. Neither assertion gives a prime term or excludes all finite covers. E is a premise of the second calculation; I have not independently replayed every large depth certificate establishing it.

The [Cauchy geometric chirp proof](https://github.com/eliottcassidy2000/each-problem/commit/6feffc54b89a883703eaa0f3a6fe84d84b1de2dc) excludes periods up to 10^18 without E. Hardy, Heraclitus, Euclid, Gauss and Nemenyi combine mandatory period marks with its exact products. Hadamard independently certifies the two large residual factors. Here a different allocation removes the need for any large chirp: certify nine selected signed witnesses via recursive Pocklington, then adaptively lift each remaining divisibility ray by exact gcd tests. In particular **the signed witnesses -137 and -209 alone finish both cutoffs**, without assuming the unfactored residuals prime.

## Proof
For any finite prime covering, let M be the lcm of ord_p(2) over its guards. For every integer n, including n<0, at least one guard divides
```
V(n)=k*2^n+1  (n>=0),   k+2^(-n)  (n<0).
```
Indeed add a multiple of M to n to make the exponent positive, and multiply by 2^(-n) if negative (all guards odd). Hence gcd(V(n),2^M-1)>1.

A certified factorization of V(n) yields a finite menu of order divisors d of the primes (exact orders are not necessary). Every possible M lies in the union of rays d*N. To certify each prime p, recursively supply Pocklington factors q^e of p−1 of product F>sqrt(p), with unit gcd witnesses. To certify q^a|ord_p(2), let v=v_q(p−1) and check 2^((p−1)/q^(v−a+1)) !=1 mod p. Fermat and this test force the stated q-primary order divisor. Merge distinct prime powers. The replay checks all products and certificates, without relying on the factor discovery software or probable-prime tests.

The intersection of two divisibility rays m*N and d*N is lcm(m,d)*N. At cutoff B discard generators >B and remove any divisible by an earlier generator. Selecting the next menu by minimizing the upper bound Σ floor(B/m), rather than number of rays, is useful because ray widths vary by orders of magnitude.

For a remaining ray m, choose a signed witness n with gcd(V(n),2^m−1)=1. For j=1,...,floor(B/m), compute gcd(V(n),(2^m)^j−1) by repeated multiplication modulo V(n). The set of hits is upward-closed under divisibility within this interval: any hit prime persists on multiples. Keep only minimal positive hit indices j, replace the ray by m*j rays and reduce the antichain. This is safe and strictly raises m (since j=1 is not a hit). It does not require primality of a witness residual or exact order extraction from an unidentified factor. In this finite run each remaining ray has a witness; there is no assertion of a uniform bound on that search for arbitrary cutoffs.

## Exact results
- B=10^40, E=1. Menus n=127,-89,103,151,-17,7,31,-113,-65 leave 21 rays, smallest 5201713354917507496554177773761680, with total lengths 5,582,893. 29 adaptive ray lifts (only -137 and -209) visit 5,583,341 indices and leave nothing.
- B=10^50, E as above. Menus n=127,-89,103,151,7,31,-113,-65 leave 22 rays, smallest 31569371131105149936516310452528569187962880, total lengths 9,198,990. 30 adaptive lifts visit 9,199,732 indices and leave nothing. The first eight smallest rays are forced to multiply by 12329 from n=-137, rather than discarded; the resulting rays are checked in turn. The terminal gcd bank is exact, not a density estimate.

This is a factor-free bounded-order extension of the [composite-block annihilator](https://github.com/eliottcassidy2000/each-problem/commit/2151686afd227000e535dcb06106f3cc117c30f8), with a complementary greedy choice of witnesses. It illustrates the archived [two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) (separate the factors before recombination), [marked Bézout gluing](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a) (a literal congruence register), and [radial detection-depth obstruction](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) (finite cutoffs do not bound arbitrary depth).

## Standalone replay, Python standard library only

110 recursive prime certificates including 2; all row and terminal assertions independently replayed. It is not necessary to repeat the heuristic search by which these menus and witnesses were discovered.
```python
from math import gcd,lcm
from functools import lru_cache
CERT = {2: [], 3: [[2, 1, 2]], 5: [[2, 2, 2]], 7: [[3, 1, 2]], 11: [[5, 1, 2]], 13: [[3, 1, 2], [2, 2, 2]], 17: [[2, 4, 3]], 19: [[3, 2, 2]], 23: [[11, 1, 2]], 29: [[7, 1, 2]], 31: [[5, 1, 2], [3, 1, 3]], 37: [[3, 2, 2]], 41: [[5, 1, 2], [2, 3, 3]], 43: [[7, 1, 2]], 47: [[23, 1, 2]], 53: [[13, 1, 2]], 59: [[29, 1, 2]], 61: [[5, 1, 2], [3, 1, 2]], 71: [[7, 1, 2], [5, 1, 2]], 73: [[3, 2, 2]], 79: [[13, 1, 2]], 83: [[41, 1, 2]], 103: [[17, 1, 2]], 107: [[53, 1, 2]], 109: [[3, 3, 3]], 113: [[7, 1, 2], [2, 4, 3]], 131: [[13, 1, 2]], 151: [[5, 2, 3]], 173: [[43, 1, 2]], 197: [[7, 2, 2]], 251: [[5, 3, 3]], 281: [[7, 1, 2], [5, 1, 2]], 283: [[47, 1, 2]], 347: [[173, 1, 2]], 349: [[29, 1, 2]], 379: [[7, 1, 2], [3, 3, 2]], 443: [[17, 1, 2], [13, 1, 2]], 503: [[251, 1, 2]], 541: [[5, 1, 2], [3, 3, 2]], 643: [[107, 1, 2]], 907: [[151, 1, 2]], 1231: [[41, 1, 2]], 1289: [[23, 1, 2], [7, 1, 2]], 1499: [[107, 1, 2]], 2269: [[7, 1, 2], [3, 4, 2]], 2473: [[103, 1, 2]], 3169: [[11, 1, 2], [3, 2, 2]], 3491: [[349, 1, 2]], 4481: [[7, 1, 2], [5, 1, 2], [2, 7, 3]], 10313: [[1289, 1, 2]], 11527: [[113, 1, 2]], 12689: [[61, 1, 2], [13, 1, 2]], 15401: [[11, 1, 2], [7, 1, 2], [5, 2, 2]], 15919: [[379, 1, 2]], 17959: [[73, 1, 2], [41, 1, 2]], 18461: [[71, 1, 2], [13, 1, 2]], 19913: [[131, 1, 2], [19, 1, 2]], 20627: [[10313, 1, 2]], 23869: [[17, 1, 2], [13, 1, 2]], 36923: [[18461, 1, 2]], 37537: [[23, 1, 2], [17, 1, 2]], 69031: [[59, 1, 2], [13, 1, 2]], 73847: [[36923, 1, 2]], 100943: [[1231, 1, 2]], 117839: [[443, 1, 2]], 155809: [[541, 1, 2]], 159191: [[15919, 1, 2]], 211061: [[173, 1, 3], [61, 1, 2]], 235679: [[117839, 1, 2]], 267133: [[197, 1, 2], [113, 1, 2]], 955147: [[159191, 1, 2]], 2118089: [[347, 1, 2], [109, 1, 2]], 5907761: [[73847, 1, 2]], 8323031: [[283, 1, 2], [173, 1, 2]], 10482187: [[643, 1, 2], [19, 1, 2]], 11783951: [[235679, 1, 2]], 13736837: [[1499, 1, 2], [79, 1, 2]], 15242891: [[3169, 1, 2], [37, 1, 2]], 18067739: [[2473, 1, 2], [281, 1, 2]], 23567903: [[11783951, 1, 2]], 26369843: [[69031, 1, 2]], 30485783: [[15242891, 1, 2]], 51350617: [[37537, 1, 2]], 68239841: [[11527, 1, 2]], 136479683: [[68239841, 1, 2]], 272959367: [[136479683, 1, 2]], 4926648227: [[955147, 1, 2]], 19419952073: [[23567903, 1, 2]], 35177370563: [[26369843, 1, 2]], 38331056531: [[4481, 1, 2], [2269, 1, 2]], 54218399533: [[20627, 1, 2], [19913, 1, 2]], 175785832349: [[272959367, 1, 2]], 216873598133: [[54218399533, 1, 2]], 1149931695931: [[38331056531, 1, 2]], 5638713551459: [[216873598133, 1, 2]], 31993021487519: [[175785832349, 1, 2]], 826386789265997: [[35177370563, 1, 2]], 4625268252039989: [[5907761, 1, 2], [100943, 1, 2]], 12694248843352523: [[18067739, 1, 2], [17959, 1, 2]], 46277660198895833: [[826386789265997, 1, 2]], 533158451420805967: [[12694248843352523, 1, 2]], 568452005790237593: [[31993021487519, 1, 2]], 604478797517977370647: [[46277660198895833, 1, 2]], 617397486745293309787: [[533158451420805967, 1, 2]], 68401057061388499725841: [[4625268252039989, 1, 2]], 4104063423683309983550461: [[68401057061388499725841, 1, 2]], 118438357964545250760752535673: [[617397486745293309787, 1, 2]], 306386576128232968429832051732129101: [[604478797517977370647, 1, 2]], 395509188084819975522837490668036936799: [[568452005790237593, 1, 2], [4926648227, 1, 2]], 264331446691103903881129025813150462044749269: [[395509188084819975522837490668036936799, 1, 2]]}
ROWS = {127: [[13736837, 1, 13736836, [[2, 2], [29, 1], [79, 1], [1499, 1]]], [306386576128232968429832051732129101, 1, 306386576128232968429832051732129100, [[2, 2], [3, 2], [5, 2], [29, 1], [19419952073, 1], [604478797517977370647, 1]]]], -89: [[10482187, 1, 3494062, [[2, 1], [11, 1], [13, 1], [19, 1], [643, 1]]], [51350617, 1, 12837654, [[2, 1], [3, 2], [19, 1], [37537, 1]]], [1149931695931, 1, 229986339186, [[2, 1], [3, 1], [38331056531, 1]]]], 103: [[2118089, 1, 264761, [[7, 1], [109, 1], [347, 1]]], [118438357964545250760752535673, 1, 29609589491136312690188133918, [[2, 1], [3, 2], [173, 1], [15401, 1], [617397486745293309787, 1]]]], 151: [[267133, 1, 89044, [[2, 2], [113, 1], [197, 1]]], [264331446691103903881129025813150462044749269, 1, 264331446691103903881129025813150462044749268, [[2, 2], [7, 1], [23869, 1], [395509188084819975522837490668036936799, 1]]]], -17: [[155809, 1, 77904, [[2, 4], [3, 2], [541, 1]]]], 7: [[907, 1, 906, [[2, 1], [3, 1], [151, 1]]], [3491, 1, 3490, [[2, 1], [5, 1], [349, 1]]]], 31: [[503, 1, 251, [[251, 1]]], [12689, 1, 6344, [[2, 3], [13, 1], [61, 1]]], [8323031, 1, 4161515, [[5, 1], [17, 1], [173, 1], [283, 1]]]], -113: [[83, 1, 82, [[2, 1], [41, 1]]], [30485783, 1, 15242891, [[15242891, 1]]], [4104063423683309983550461, 1, 4104063423683309983550460, [[2, 2], [3, 1], [5, 1], [68401057061388499725841, 1]]]], -65: [[31, 1, 5, [[5, 1]]], [211061, 1, 1220, [[2, 2], [5, 1], [61, 1]]], [5638713551459, 1, 5638713551458, [[2, 1], [13, 1], [216873598133, 1]]]]}
CASES = [(10000000000000000000000000000000000000000, 1, [127, -89, 103, 151, -17, 7, 31, -113, -65], [[5201713354917507496554177773761680, 1922443, -137, [12329]], [8737815147543151273529694908299440, 1144450, -137, [12329]], [12022503052094106730446410881078320, 831773, -137, [12329]], [20195347592665958903720950483420560, 495163, -137, [12329]], [21403771345644170190739321659248880, 467207, -137, [12329]], [27605925944229956015573896662475920, 362241, -137, [12329]], [49469643706157717858066379199191120, 202144, -137, [12329]], [63804424864478507612154237981484080, 156728, -137, [12329]], [28974142473090069459811098252041230320, 345, -137, []], [64131923952777949925016457772707752720, 155, -209, []], [66966726643102213519695849602399929680, 149, -137, []], [70973797220293544949254620059592910640, 140, -137, []], [107728522954059512051347608524423795760, 92, -209, []], [148225440129268241879673799752814607280, 67, -209, []], [164038776356837398591323592058264409360, 60, -137, []], [248988440469978607323975598510092084240, 40, -209, []], [263887096920446974281625096736879441520, 37, -209, []], [340353460966411127716010571951665617680, 29, -209, []], [469613400922184339139840100836940808880, 21, -137, []], [609911237253218503472100389146827318480, 16, -209, []], [786644754154155520350249600073717222320, 12, -209, []], [1085397860409551883177511226437697631120, 9, -137, []], [1483678991758136179035431075552565981840, 6, -137, []], [1933881699567119042967273351221267029680, 5, -137, []], [3248525948101199333144495725621057543440, 3, -137, []], [3429165351811851168764009571972486938160, 2, -137, []], [4469700087078970503281976156133921810320, 2, -137, []], [7508182489319990511704827869150656176560, 1, -137, []], [7957447649038473439094846084533410236880, 1, -137, []]]), (100000000000000000000000000000000000000000000000000, 472801963659264, [127, -89, 103, 151, 7, 31, -113, -65], [[31569371131105149936516310452528569187962880, 3167627, -137, [12329]], [53030090365707325872364419960815375434199040, 1885721, -137, [12329]], [72964970362620512104928426145248149977477120, 1370520, -137, [12329]], [122566235348555342579173394478970635937320960, 815885, -137, [12329]], [129900199244383485804353998747289686330798080, 769821, -137, [12329]], [167541281513967766600736992147117899280158720, 596867, -137, [12329]], [300232910836356533415361228892742387612241920, 333074, -137, [12329]], [387231173830296361216272915624795674495201280, 258243, -137, [12329]], [175845033074300017711340732377077766613586309120, 568, -137, []], [389218776675395393567309591569224729518394347520, 256, -209, []], [406423288363779511134158381454305566543984250880, 246, -137, []], [430742332795609993567415323583129274112279818240, 232, -137, []], [653807984118805620680380933696892763728239964160, 152, -209, []], [899585119600748293741662565944764441072315412480, 111, -209, []], [995556782421641640761774489606040507716461301760, 100, -137, []], [1511119115612338818658628780531228970471230115840, 66, -209, []], [1601539556484003996481880450555334542772409528320, 62, -209, []], [2065616459785708594420486376181816580225076858880, 48, -209, []], [2850099328875461785514698440908183168918627758080, 35, -137, []], [3701571557701439700477988591018620896871330631680, 27, -209, []], [4774173142153723837435428776738105870851336581120, 20, -209, []], [6587315667400901742679667257463284277831795281920, 15, -137, []], [9004497082861518708817354038407128497818612797440, 11, -137, []], [11736792270487378293194513169513503768733577850880, 8, -137, []], [19715411882064070882290994286364220460184722903040, 5, -137, []], [20811718423302450525677195757642965865819177922560, 4, -137, []], [27126758294040364399502550305696773611178931589120, 3, -137, []], [45567408919472587668341437125437834043738200616960, 2, -137, []], [48294014096595605763800373861440810589379148206080, 2, -137, []], [62288133954090869361182304657716441533571654430720, 1, -137, []]])]

@lru_cache(None)
def prime(p):
 if p==2:return True
 assert p>2 and p%2==1
 F=1; seen=set()
 for q,e,a in CERT[p]:
  assert q<p and q not in seen and e>=1 and prime(q)
  seen.add(q);F*=q**e
  assert (p-1)%q**e==0
  assert pow(a,p-1,p)==1 and gcd(pow(a,(p-1)//q,p)-1,p)==1
 assert (p-1)%F==0 and F*F>p
 return True
def value(n):
 return 24737*2**n+1 if n>=0 else 24737+2**(-n)
def menu(n):
 N=1;orders=[]
 for p,e,d,ds in ROWS[n]:
  assert prime(p) and e>=1
  N*=p**e
  D=1;seen=set()
  for q,a in ds:
   assert prime(q) and q not in seen and a>=1
   seen.add(q);v=0;t=p-1
   while t%q==0:t//=q;v+=1
   assert a<=v and pow(2,(p-1)//q**(v-a+1),p)!=1
   D*=q**a
  assert D==d
  orders.append(d)
 assert N==value(n)
 return orders
def reduce(bank,B):
 A=[]
 for m in sorted(set(x for x in bank if x<=B)):
  if not any(m%d==0 for d in A):A.append(m)
 return A
for B,E,ns,records in CASES:
 A=[E]
 for n in ns:A=reduce([lcm(m,d) for m in A for d in menu(n)],B)
 print("initial rays",len(A),"min",min(A),"total lengths",sum(B//m for m in A))
 visits=0
 for m,L,n,expected in records:
  assert m==A[0] and L==B//m
  N=value(n);x=pow(2,m,N);z=1;C=[]
  for j in range(1,L+1):
   z=z*x%N
   if gcd(z-1,N)>1 and not any(j%d==0 for d in C):C.append(j)
  assert C==expected
  A=reduce(A[1:]+[m*d for d in C],B);visits+=L
 assert not A
 print("PASS",B,E,visits)
```

Further progress: use chirp to isolate minimal hit indices by recursive interval subdivision, or use Pocklington only on the exact residual blocks that cap huge widths. This hybrid can be transferred to other multipliers, but no uniform unbounded covering exclusion or prime-existence theorem follows.
