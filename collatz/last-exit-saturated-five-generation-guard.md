# Two more guarded inverse generations at e≥5

Extend [variable-depth third refinement](https://github.com/eliottcassidy2000/each-problem/commit/27c5f4a5b270b3e679ef8a802476904c15c69668). The same conditional escape-ray, UniformLowLandingLowerBound c and uniform finite high-prefix correction assumptions remain.

For an initial off-ray exponent e≥5 the universal lower bound after k further odd inverse moves is (2/3)^k(2^e z+2)/3−1. At k=5,e=5, this equals (1024z−665)/729. For integer z>R≥4 this is >R (also for every earlier step); k=6 no longer gives a uniform bound for e=5. Use k=2 when e=3 and k=5 for all e≥5. This is a saturated physical cutoff at the first exponent of each bin, not unrestricted refinement.

Exact F_j recursion from the preceding note gives W over 729 residues z≡2 mod3 modulo 2187, with geometric period 1458. The minimum is unique at z=2096. W≈0.1229922218146368 and 2(1+2W)/3≈0.830656295752849. In particular the exact rational comparison W>12299222/10^8 supplies a strict uniform bound, improving .82662443 to .83065629 in the conditional before-low coefficient. This still multiplies c/(R+1); no unconditional positivity of c or proof of escape exclusion follows.

The exact minimum (reduced fraction) is

```
167397370536338687244798011434109625508697060648601075462550917397523365759592648379315811580933307223056248782242456371317628287064240936882740690422979901434561758880442708254325265220005539642924874009967830354662492600861154435580211581613108551133890764766382739760688098556465267897457473852944327893546636147829278159631780281366344094031763219303463462192314949967844854677394535629409280143751419906616991310668092608081265435955922414656848860030028282473270174113317202866832929940895495607782669885694772047875745433406141072232419246951304913455001607031155213168322565182859044775744065323149844757960808303142974457709667049215788197470
/
1361040300488477027254292029458181250890288750510126896840973384975637945296521365848703917234096622247717916311155724428524511839105948978817280563727377517721168778942209660817567654161926817749812815931737657743253146885764389121237278379319904020624452523864019246558907806867452173207728321564799653098177142881258930670684370043910118506443421669014575473756197847203367761043027556846146800990353628062517821567685520569352499642509761649378592106505391772012475980740964920213221659723125440377938037004370393351261361327267544846832641268254534162531018762043180528575888053466733886786074952528353419019189451427533530197452364637265620864577
```

Replay in integer arithmetic (same recurrence as previous note, extended to 5):
```python
from fractions import Fraction
D=[1]; F=[{1:1,2:1}]
for j in range(1,6):
    mod=3**(j+1); T=2*3**j
    D.append(D[-1]*(2**T-1)); m={}
    for y in range(1,mod):
        if y%3==0: continue
        S=0
        for e in range(1,T+1):
            u=(pow(2,e,mod)*y-1)%mod
            if u%3==0 and u%9: S+=3*2**(T-e)*F[j-1][u//3]
        m[y]=max(D[j],S)
    F.append(m)
mod=2187; T=1458; R=2**T-1; den=8*R*D[5]
values=[]
for z in range(2,mod,3):
    u=(8*z-1)%mod
    S=3*F[2][(u//3)%27]*(D[5]//D[2])*R if u%9 else 0
    for e in range(5,T+4,2):
        u=(pow(2,e,mod)*z-1)%mod
        if u%3==0 and u%9: S+=3*2**(T+3-e)*F[5][u//3]
    values.append((Fraction(S,den),z))
w,z=min(values)
assert z==2096 and sum(x==w for x,_ in values)==1
assert w>Fraction(12299222,10**8)
print(w,z)
```
Independent JS BigInt implementation used the exact same periodic rails. As before, finite truncations approximate the weight while preserving the physical antichain. An unbounded variable depth d(e) still requires control of higher-residue minima and cannot be interchanged with an infinite physical limit without proof.
