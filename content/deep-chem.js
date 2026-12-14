/* CHEMISTRY & NANO, DEEPER: energy and electrons, plus "Underneath" cards. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
function D(key,h,t,x){var c={h:h,t:t}; if(x) for(var k in x) c[k]=x[k]; GS.deepen(key,[c])}

GS.extend('chem',[
{name:'Energy, light and reactions',lessons:[
 {id:'entropy',title:'Entropy, properly',level:2,cards:[
  {h:'Counting arrangements',t:'A **microstate** is one exact arrangement of every molecule. A **macrostate** is what you can measure: temperature, pressure, volume. Enormously many microstates look identical from outside.'},
  {h:'What entropy measures',eq:r`S = k \ln W`,defs:[[r`S`,'entropy'],[r`k`,'Boltzmann’s constant'],[r`W`,'number of microstates consistent with what you observe']],t:'Entropy is a count of how many ways the molecules could be arranged without your noticing any difference. This equation is carved on Boltzmann’s gravestone.'},
  {h:'Why it only goes up',t:'Shuffle a system at random and it drifts toward the macrostate with the most microstates, simply because there are more of them. A gas spreads through a room because “spread out” can happen in overwhelmingly more ways than “all in one corner.” The second law is statistics.'},
  {h:'Why heat flows from hot to cold',t:'Move a little energy from a hot object to a cold one. The hot object loses a few arrangements. The cold one gains many more, because energy matters more where there is less of it. The total count rises. The reverse would lower it, so it essentially never happens.'},
  {h:'Order is allowed, at a price',t:'A freezer makes ice, and a cell builds proteins. Both lower entropy locally by dumping more of it into the surroundings as heat. No engine, living or mechanical, escapes paying this.'}
 ],qs:[
  M('Entropy is a measure of…',['energy','the number of microscopic arrangements consistent with what is observed','temperature','mass'],1,'More possible arrangements, more entropy.'),
  M('A gas spreads to fill a room because…',['molecules repel','spread-out states vastly outnumber concentrated ones','of gravity','of pressure from walls'],1,'It is overwhelmingly probable, not forced.'),
  M('A refrigerator can lower the entropy inside it because it…',['violates the second law','increases the entropy of its surroundings by more','uses magnets','destroys heat'],1,'The total still rises.')
 ]},
 {id:'light',title:'Light and matter',level:2,cards:[
  {h:'Photons',eq:r`E = h f = \frac{h c}{\lambda}`,t:'Light arrives in packets whose energy depends only on frequency. A red photon carries about 1.8 electron-volts and a violet one about 3.1. No photon is ever partly absorbed.'},
  {h:'Absorption is a matching game',t:'A molecule can absorb a photon only if the photon’s energy equals the gap between two of its allowed electron states. Everything else passes through or bounces off. That is why each substance has its own spectrum.'},
  {h:'Why things have color',t:'A leaf’s chlorophyll absorbs red and blue light and does not absorb green. You see what is left. Dyes are molecules with long chains of alternating bonds, which bring their energy gaps down into the visible range. Lengthen the chain and the color shifts toward red.'},
  {h:'Fluorescence',t:'A molecule absorbs a photon, loses a little of the energy as vibration, then emits a photon of lower energy. Ultraviolet goes in and visible light comes out. That is how highlighter ink, white paper brighteners and quantum-dot displays work.'},
  {h:'The photoelectric effect',t:'Light shining on metal knocks electrons out, but only above a threshold frequency. Dim violet light works. Bright red light of any intensity does not. Einstein explained it in 1905: each electron is ejected by one photon, and a red photon does not have enough. It was the evidence that light is quantized.'}
 ],qs:[
  M('A molecule absorbs a photon only when the photon’s energy…',['is very high','matches a gap between its allowed states','is zero','exceeds the molecule’s mass'],1,'Absorption is quantized.'),
  M('Leaves look green because chlorophyll…',['emits green','absorbs red and blue, leaving green','reflects all light','is fluorescent'],1,'You see the light that was not absorbed.'),
  M('In fluorescence, the emitted light has ___ than the absorbed light.',['higher energy','lower energy','the same energy','no energy'],1,'Some energy is lost as vibration first.'),
  M('The photoelectric effect showed that light…',['is only a wave','comes in quanta whose energy depends on frequency','has no energy','travels instantly'],1,'Brightness changes the number of photons, not the energy of each.')
 ]},
 {id:'polymers',title:'Polymers',level:2,cards:[
  {h:'Long chains',t:'A polymer is a molecule made by linking thousands of small units, **monomers**, end to end. Polyethylene is a chain of carbons with hydrogens attached, tens of thousands of units long. Its properties come from the chain, not the unit.'},
  {h:'Why plastics are tough',t:'The chains are tangled like cooked spaghetti and held to each other only by weak forces. Pull on the material and chains uncoil and slide before anything breaks. That absorbs energy.'},
  {h:'Thermoplastic or thermoset',t:'In a **thermoplastic** the chains are separate. Heat it and they slide, so it melts and can be remolded: PLA, ABS, nylon. In a **thermoset** the chains are chemically cross-linked into one network. It never melts, it only chars: epoxy, vulcanized rubber.'},
  {h:'The glass transition',t:'Below a certain temperature the chains are frozen in place and the plastic is hard and brittle. Above it they can wriggle and the material is leathery or rubbery. PLA’s is about 60 °C, which is why a printed part droops in a hot car.'},
  {h:'Fibers and composites',t:'Line the chains up and pull along them, and you are loading strong covalent bonds instead of weak inter-chain forces. Kevlar’s rigid chains lock together with hydrogen bonds. Carbon fiber set in epoxy puts stiff fibers where the load is and uses the resin only to hold them in place.'}
 ],qs:[
  M('A thermoset differs from a thermoplastic in that its chains are…',['shorter','cross-linked into a network','metallic','liquid'],1,'So it cannot be remelted.'),
  M('Above its glass transition temperature a polymer becomes…',['harder','soft and rubbery','a gas','crystalline'],1,'The chains gain freedom to move.'),
  M('Aligned polymer fibers are strong because the load is carried by…',['weak forces between chains','covalent bonds along the chains','air gaps','pigment'],1,'The chain backbone is far stronger than the forces between chains.')
 ]},
 {id:'corrosion',title:'Corrosion',level:2,cards:[
  {h:'Metals want to go back',t:'Iron comes from ore, which is iron oxide. We spend a great deal of energy stripping the oxygen away. Rusting is the metal returning to its lower-energy state. Corrosion is thermodynamically downhill.'},
  {h:'It is a battery',t:'At one spot on the surface, iron atoms give up electrons and dissolve. The electrons travel through the metal to another spot, where they combine with oxygen and water. Rust forms between. It needs metal, oxygen and an electrolyte. Salt water is an excellent electrolyte.'},
  {h:'Galvanic corrosion',t:'Join two different metals in an electrolyte and the more reactive one becomes the anode and corrodes faster, protecting the other. A stainless fastener in an aluminum plate in sea water will eat the aluminum.'},
  {h:'Sacrificial anodes',t:'Turn that to your advantage. Bolt a block of zinc to a steel hull or a propeller shaft. Zinc is more reactive than steel, so it corrodes instead. Replace the zinc before it is gone. Galvanized steel uses the same principle as a coating.'},
  {h:'Passivation',t:'Aluminum, titanium and stainless steel are very reactive, and that is what saves them. They form an oxide film a few nanometers thick in an instant, and it seals the surface. Stainless steel needs at least about 10.5% chromium to do it. **Anodizing** thickens aluminum’s film on purpose.'}
 ],qs:[
  M('Rusting requires metal, oxygen and…',['light','an electrolyte such as water','heat','nitrogen'],1,'Ions must be able to move to complete the circuit.'),
  M('A zinc anode protects a steel hull because zinc…',['is harder','is more reactive and corrodes in the steel’s place','repels water','conducts better'],1,'It becomes the anode of the cell.'),
  M('Stainless steel resists rust because of…',['its hardness','a thin, self-healing chromium oxide film','its color','added zinc'],1,'Passivation.'),
  M('Aluminum bolted to stainless steel in sea water will…',['protect the stainless and corrode faster itself','be protected','not react','melt'],0,'The more reactive metal is consumed.')
 ]}
]}
]);

D('chem/atoms','Underneath: why electrons do not fall in','Opposite charges attract, so why does the electron not spiral into the nucleus? Because it is a wave. Confining a wave to a smaller space forces a shorter wavelength, which means more kinetic energy. The atom’s size is the balance point between electrical attraction pulling in and that confinement energy pushing out.');
D('chem/bonds','Underneath: what a covalent bond really is','When two atoms approach, their electron waves overlap. The combined wave can pile up between the nuclei, where an electron is attracted to both at once. That lowers the energy. Spreading over two atoms also relaxes the confinement. A bond is electrons finding a roomier, lower-energy place to be.');
D('chem/forces','Underneath: they are all electric','Gravity is far too weak to matter between molecules and the nuclear forces do not reach that far. Every intermolecular force, from hydrogen bonds to the faintest dispersion attraction, is the electric force between charges, arranged in more or less lopsided ways.');
D('chem/crystals','Underneath: why atoms line up','Each atom sits at the distance from its neighbors where attraction and repulsion balance. If every atom is to be at that ideal distance from as many neighbors as possible, the arrangement has to repeat. A crystal is what minimizing energy looks like when all the atoms are the same.');
D('chem/nanoscale','Underneath: why surface atoms are different','An atom inside a crystal has a full set of neighbors and all its bonds satisfied. One at the surface is missing some, so it sits at higher energy. That extra energy per unit area is **surface energy**. Small particles have so much of it that they melt, sinter and react more readily to get rid of it.');
D('chem/confinement','Underneath: how small is small enough','An electron and the hole it leaves behind orbit each other at a natural distance called the exciton Bohr radius: about 5 nm in cadmium selenide. Make the crystal smaller than that and the pair is being squeezed. That is the size at which quantum confinement switches on.');
D('chem/carbon','Underneath: one spare electron','In graphene each carbon uses three of its four outer electrons for bonds in the plane. The fourth sits in an orbital sticking out above and below the sheet and merges with its neighbors into a cloud that spans the whole layer. Those roaming electrons are why graphene conducts, and their absence is why diamond does not.');
D('chem/probe','Underneath: why tunneling is so sensitive','The electron’s wave does not stop at the surface. It decays exponentially into the gap, falling by about a factor of ten for every tenth of a nanometer. The current depends on how much of that tail reaches the tip. A bump one atom high changes it tenfold.');
D('chem/electron','Underneath: where the wavelength comes from',r`De Broglie proposed in 1924 that anything with momentum $p$ has a wavelength $h/p$. For a baseball it is absurdly small. For an electron it is comparable to the spacing of atoms, which is why electrons diffract from crystals and why a beam of them can resolve what light cannot.`);
D('chem/spectro','Underneath: why only one photon in ten million','A photon usually just bounces off a molecule’s electron cloud unchanged. To exchange energy with a vibration, the vibration has to change how easily that cloud is distorted, and the coupling is weak. That is why Raman needed the laser to become practical.');
D('chem/catalysis','Underneath: what the surface does','A molecule sticking to a metal surface shares electrons with it. That weakens bonds inside the molecule, sometimes splitting it outright. Fragments on the surface can then meet and combine in ways that would need far more energy in the gas. A good catalyst holds molecules firmly enough to activate them and loosely enough to let the product go.');
D('chem/making','Underneath: why self-assembly finds the answer','Thermal motion makes molecules try arrangement after arrangement, millions of times a second. Weak bonds let wrong arrangements fall apart again. Only arrangements where many weak bonds cooperate last. Given time, the system settles into the lowest free energy, which you arranged in advance to be the structure you wanted.');
})();
