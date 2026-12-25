# Transfer 963 — exact cycle-multiplicity audit at six sites
Source: https://github.com/eliottcassidy2000/math/commit/4396d5db9e87a05c38a2ea540e50e41390a4443e (S92f).
The archived 27-polynomial claim and the later 24 claim are about different objects. Here is an exhaustive labelled audit that does not need any isomorphism identification.

Define I_T(x) with one vertex per actual directed odd cycle modulo cyclic rotation, independent sets being disjoint cycle occurrences. At n≤6 I=1+a x+b x², where a is total number of distinct directed triangles and pentagons, b is number of ordered-complement triangle pairs divided by 2. Define J_T using *one* cycle per actual support instead. J's b is the same but a can be lower. For each mask, enumerate directed cycles on each 3/5-set starting at its smallest label, with every ordering of the other labels; compute H independently by Held–Karp. For every labelled board n=3,4,5,6 (8+64+1024+32768 boards) H=I(2) exactly. The counts of distinct I at n=3..6 are 2,3,7,27. The numbers of distinct H are 2,3,7,19. The counts of distinct J are 2,3,6,24. At n=5 precisely 184 labelled boards fail H=J(2); the first mask 40 has H=15, 7 actual cycles on 5 distinct supports. At n=6, 17,808 fail, first mask72 (same 7 versus5). The seven split H values are 9,17,23,29,33,37,45.

Exact representative list (mask bit1 for i→j in increasing lex order): [["1,0,0",32767],["1,1,0",32765],["1,2,0",32763],["1,4,0",32759],["1,5,0",32755],["1,8,0",32751],["1,7,0",32749],["1,9,0",32747],["1,11,0",32743],["1,6,0",32694],["1,11,1",32687],["1,9,1",32686],["1,6,1",32684],["1,2,1",32680],["1,16,0",32679],["1,12,0",32678],["1,14,2",32623],["1,12,2",32622],["1,13,1",32621],["1,16,1",32619],["1,10,2",32614],["1,12,1",32613],["1,14,1",32611],["1,16,2",32487],["1,19,1",32423],["1,14,4",32359],["1,20,1",31435]]. This lets future sessions obtain any of the 27 count types without recanonicalizing 56 classes. Replay pseudocode:
```
for each orientation mask:
  c = array indexed by subsets
  for S of sizes 3 or 5:
    c[S] = number of cyclic orders on S starting at its minimum
    // require every successive arc including wrap to be oriented
  a=sum(c); b=sum_{|S|=3} c[S]*c[V\\S]/2 if n=6 else 0
  J_a=count_nonzero(c); J_b=b
  H=sum_{v} dp[V,v] (dp singleton=1, append only along an arc)
  assert H == 1+2*a+4*b
```
This is one check per exact labelled orientation, with cycle multiplicity retained as the user requested for joint numerical observers. It resolves the discrepancy between the two sessions without inferring any universal Euclidean or topological scissors relation. The conflict graph uses cycle occurrences, not simply supports.

Peer connection: Lagrange's ternary lift run proof says entire unmarked slot decks tie; such invariance cannot justify forgetting multiplicities of individual cycles inside a single named support. 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840 — opus-2026-03-16-S90as: formal group law F(x,y)=(x+y)/(1+xy), Cayley=multiplication
- https://github.com/eliottcassidy2000/math/commit/46ac0a99a54b44632a25ae8b6d99808ea438cc9d — kind-pasteur-2026-07-18-S128c59: HYP-7495 + session log
- https://github.com/eliottcassidy2000/math/commit/f9b8e9bdac2739b5fbafea9287fa45eb1ef7bd2c — monad-explorer-2026-07-09-S2: THM-666 clamped grid-port PROVED + phi-interval drift composition (closed-form valid-phase interval; mass criterion; exact-rational checker) -- 100% fire on single-scale all r; residual = detuned-harmonic families (loose, M = 2/23, foreign-ruler witness 48/161); gcd-subgroup dispatch named; HYP-5717; canon + INDEX + log
