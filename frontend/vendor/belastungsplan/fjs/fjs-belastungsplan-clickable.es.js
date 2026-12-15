// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = process.env.NODE_ENV === "production" ? {} : Object.freeze({}), n = process.env.NODE_ENV === "production" ? [] : Object.freeze([]), r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), ee = (e) => x(e).slice(8, -1), S = (e) => x(e) === "[object Object]", C = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, te = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ne = /* @__PURE__ */ e("bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"), re = 1e4, ie = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > re && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, ae = /-\w/g, w = /* @__PURE__ */ ie((e) => e.replace(ae, (e) => e.slice(1).toUpperCase())), oe = /\B([A-Z])/g, T = /* @__PURE__ */ ie((e) => e.replace(oe, "-$1").toLowerCase()), se = /* @__PURE__ */ ie((e) => e.charAt(0).toUpperCase() + e.slice(1)), ce = /* @__PURE__ */ ie((e) => e ? `on${se(e)}` : ""), le = (e, t) => !Object.is(e, t), ue = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, E = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, de = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, fe = (e) => {
	let t = g(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, pe, me = () => pe ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function he(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? ye(r) : he(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var ge = /;(?![^(]*\))/g, _e = /:([^]+)/, ve = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function ye(e) {
	let t = {};
	return e.replace(ve, (e) => e.startsWith("/*") ? "" : e).split(ge).forEach((e) => {
		if (e) {
			let n = e.split(_e);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function be(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = be(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var xe = "html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot", Se = "svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view", Ce = "annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics", we = /* @__PURE__ */ e(xe), Te = /* @__PURE__ */ e(Se), Ee = /* @__PURE__ */ e(Ce), De = /* @__PURE__ */ e("itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
function Oe(e) {
	return !!e || e === "";
}
function ke(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Ne(e[i], t[i], n);
	return r;
}
function Ae(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Ne(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function je(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? Ae(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = u(e, r), a = u(t, r);
		if (i && !a || !i && a || !Ne(e[r], t[r], n)) return !1;
	}
	return Pe(e) === Pe(t);
}
function Me(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Ne(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? Me(e, t, n, ke) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : Me(e, t, n, je) : String(e) === String(t))));
}
function Pe(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? x(e) : String(e);
}
// node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
function Fe(e, ...t) {
	console.warn(`[Vue warn] ${e}`, ...t);
}
var D, Ie = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && D && (D.active ? (this.parent = D, this.index = (D.scopes || (D.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = D;
			try {
				return D = this, e();
			} finally {
				D = t;
			}
		} else process.env.NODE_ENV !== "production" && this._warnOnRun && Fe("cannot run an inactive effect scope.");
	}
	on() {
		++this._on === 1 && (this.prevScope = D, D = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (D === this) D = this.prevScope;
			else {
				let e = D;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function Le() {
	return D;
}
var O, Re = /* @__PURE__ */ new WeakSet(), ze = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, D && (D.active ? D.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Re.has(this) && (Re.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ue(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, nt(this), Ke(this);
		let e = O, t = Qe;
		O = this, Qe = !0;
		try {
			return this.fn();
		} finally {
			process.env.NODE_ENV !== "production" && O !== this && Fe("Active effect was not restored correctly - this is likely a Vue internal bug."), qe(this), O = e, Qe = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Xe(e);
			this.deps = this.depsTail = void 0, nt(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Re.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Je(this) && this.run();
	}
	get dirty() {
		return Je(this);
	}
}, Be = 0, Ve, He;
function Ue(e, t = !1) {
	e.flags |= 8, t ? (e.next = He, He = e) : (e.next = Ve, Ve = e);
}
function We() {
	Be++;
}
function Ge() {
	if (--Be > 0) return;
	if (He) {
		let e = He;
		for (He = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Ve;) {
		let t = Ve;
		for (Ve = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Ke(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function qe(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Xe(r), Ze(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Je(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Ye(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Ye(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === rt) || (e.globalVersion = rt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Je(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = O, r = Qe;
	O = e, Qe = !0;
	try {
		Ke(e);
		let n = e.fn(e._value);
		(t.version === 0 || le(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		O = n, Qe = r, qe(e), e.flags &= -3;
	}
}
function Xe(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), process.env.NODE_ENV !== "production" && n.subsHead === e && (n.subsHead = i), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Xe(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Ze(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Qe = !0, $e = [];
function et() {
	$e.push(Qe), Qe = !1;
}
function tt() {
	let e = $e.pop();
	Qe = e === void 0 || e;
}
function nt(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = O;
		O = void 0;
		try {
			t();
		} finally {
			O = e;
		}
	}
}
var rt = 0, it = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, at = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0, process.env.NODE_ENV !== "production" && (this.subsHead = void 0);
	}
	track(e) {
		if (!O || !Qe || O === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== O) t = this.activeLink = new it(O, this), O.deps ? (t.prevDep = O.depsTail, O.depsTail.nextDep = t, O.depsTail = t) : O.deps = O.depsTail = t, ot(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = O.depsTail, t.nextDep = void 0, O.depsTail.nextDep = t, O.depsTail = t, O.deps === t && (O.deps = e);
		}
		return process.env.NODE_ENV !== "production" && O.onTrack && O.onTrack(s({ effect: O }, e)), t;
	}
	trigger(e) {
		this.version++, rt++, this.notify(e);
	}
	notify(e) {
		We();
		try {
			if (process.env.NODE_ENV !== "production") for (let t = this.subsHead; t; t = t.nextSub) t.sub.onTrigger && !(t.sub.flags & 8) && t.sub.onTrigger(s({ effect: t.sub }, e));
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Ge();
		}
	}
};
function ot(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) ot(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), process.env.NODE_ENV !== "production" && e.dep.subsHead === void 0 && (e.dep.subsHead = e), e.dep.subs = e;
	}
}
var st = /* @__PURE__ */ new WeakMap(), ct = /* @__PURE__ */ Symbol(process.env.NODE_ENV === "production" ? "" : "Object iterate"), lt = /* @__PURE__ */ Symbol(process.env.NODE_ENV === "production" ? "" : "Map keys iterate"), ut = /* @__PURE__ */ Symbol(process.env.NODE_ENV === "production" ? "" : "Array iterate");
function k(e, t, n) {
	if (Qe && O) {
		let r = st.get(e);
		r || st.set(e, r = /* @__PURE__ */ new Map());
		let i = r.get(n);
		i || (r.set(n, i = new at()), i.map = r, i.key = n), process.env.NODE_ENV === "production" ? i.track() : i.track({
			target: e,
			type: t,
			key: n
		});
	}
}
function dt(e, t, n, r, i, a) {
	let o = st.get(e);
	if (!o) {
		rt++;
		return;
	}
	let s = (o) => {
		o && (process.env.NODE_ENV === "production" ? o.trigger() : o.trigger({
			target: e,
			type: t,
			key: n,
			newValue: r,
			oldValue: i,
			oldTarget: a
		}));
	};
	if (We(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && C(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === ut || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(ut)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(ct)), f(e) && s(o.get(lt)));
				break;
			case "delete":
				i || (s(o.get(ct)), f(e) && s(o.get(lt)));
				break;
			case "set": f(e) && s(o.get(ct));
		}
	}
	Ge();
}
function ft(e) {
	let t = /* @__PURE__ */ j(e);
	return t === e || (k(t, "iterate", ut), /* @__PURE__ */ A(e)) ? t : /* @__PURE__ */ tn(e) ? /* @__PURE__ */ en(e) ? t.map((e) => on(an(e))) : t.map(on) : t.map(an);
}
function pt(e) {
	return k(e = /* @__PURE__ */ j(e), "iterate", ut), e;
}
function mt(e, t) {
	return /* @__PURE__ */ tn(e) ? on(/* @__PURE__ */ en(e) ? an(t) : t) : an(t);
}
var ht = {
	__proto__: null,
	[Symbol.iterator]() {
		return gt(this, Symbol.iterator, (e) => mt(this, e));
	},
	concat(...e) {
		return ft(this).concat(...e.map((e) => d(e) ? ft(e) : e));
	},
	entries() {
		return gt(this, "entries", (e) => (e[1] = mt(this, e[1]), e));
	},
	every(e, t) {
		return yt(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return yt(this, "filter", e, t, (e) => e.map((e) => mt(this, e)), arguments);
	},
	find(e, t) {
		return yt(this, "find", e, t, (e) => mt(this, e), arguments);
	},
	findIndex(e, t) {
		return yt(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return yt(this, "findLast", e, t, (e) => mt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return yt(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return yt(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return xt(this, "includes", e);
	},
	indexOf(...e) {
		return xt(this, "indexOf", e);
	},
	join(e) {
		return ft(this).join(e);
	},
	lastIndexOf(...e) {
		return xt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return yt(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return St(this, "pop");
	},
	push(...e) {
		return St(this, "push", e);
	},
	reduce(e, ...t) {
		return bt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return bt(this, "reduceRight", e, t);
	},
	shift() {
		return St(this, "shift");
	},
	some(e, t) {
		return yt(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return St(this, "splice", e);
	},
	toReversed() {
		return ft(this).toReversed();
	},
	toSorted(e) {
		return ft(this).toSorted(e);
	},
	toSpliced(...e) {
		return ft(this).toSpliced(...e);
	},
	unshift(...e) {
		return St(this, "unshift", e);
	},
	values() {
		return gt(this, "values", (e) => mt(this, e));
	}
};
function gt(e, t, n) {
	let r = pt(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ A(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => _t(a.next(), n), i !== vt[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => _t(a._next(), n);
	}
	return a;
}
function _t(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var vt = Array.prototype;
function yt(e, t, n, r, i, a) {
	let o = pt(e), s = o !== e && !/* @__PURE__ */ A(e), c = o[t];
	if (c !== vt[t]) {
		let t = c.apply(e, a);
		return s ? an(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, mt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function bt(e, t, n, r) {
	let i = pt(e), a = i !== e && !/* @__PURE__ */ A(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = mt(e, t)), n.call(this, t, mt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? mt(e, c) : c;
}
function xt(e, t, n) {
	let r = /* @__PURE__ */ j(e);
	k(r, "iterate", ut);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ nn(n[0]) ? (n[0] = /* @__PURE__ */ j(n[0]), r[t](...n)) : i;
}
function St(e, t, n = []) {
	et(), We();
	let r = (/* @__PURE__ */ j(e))[t].apply(e, n);
	return Ge(), tt(), r;
}
var Ct = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), wt = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function Tt(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ j(this);
	return k(t, "has", e), t.hasOwnProperty(e);
}
var Et = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? qt : Kt : i ? Gt : Wt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = ht[t])) return e;
			if (t === "hasOwnProperty") return Tt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ M(e) ? e : n);
		if ((_(t) ? wt.has(t) : Ct(t)) || (r || k(e, "get", t), i)) return o;
		if (/* @__PURE__ */ M(o)) {
			let e = a && C(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ Zt(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ Zt(o) : /* @__PURE__ */ Yt(o) : o;
	}
}, Dt = class extends Et {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && C(t);
		if (!this._isShallow) {
			let r = /* @__PURE__ */ tn(i);
			if (!/* @__PURE__ */ A(n) && !/* @__PURE__ */ tn(n) && (i = /* @__PURE__ */ j(i), n = /* @__PURE__ */ j(n)), !a && /* @__PURE__ */ M(i) && !/* @__PURE__ */ M(n)) return r ? (process.env.NODE_ENV !== "production" && Fe(`Set operation on key "${String(t)}" failed: target is readonly.`, e[t]), !0) : (i.value = n, !0);
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ M(e) ? e : r);
		return e === /* @__PURE__ */ j(r) && s && (o ? le(n, i) && dt(e, "set", t, n, i) : dt(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && dt(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && wt.has(t) || k(e, "has", t), n;
	}
	ownKeys(e) {
		return k(e, "iterate", d(e) ? "length" : ct), Reflect.ownKeys(e);
	}
}, Ot = class extends Et {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return process.env.NODE_ENV !== "production" && Fe(`Set operation on key "${String(t)}" failed: target is readonly.`, e), !0;
	}
	deleteProperty(e, t) {
		return process.env.NODE_ENV !== "production" && Fe(`Delete operation on key "${String(t)}" failed: target is readonly.`, e), !0;
	}
}, kt = /* @__PURE__ */ new Dt(), At = /* @__PURE__ */ new Ot(), jt = /* @__PURE__ */ new Dt(!0), Mt = /* @__PURE__ */ new Ot(!0), Nt = (e) => e, Pt = (e) => Reflect.getPrototypeOf(e);
function Ft(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ j(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? Nt : t ? on : an;
		return !t && k(a, "iterate", l ? lt : ct), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function It(e) {
	return function(...t) {
		if (process.env.NODE_ENV !== "production") {
			let n = t[0] ? `on key "${t[0]}" ` : "";
			Fe(`${se(e)} operation ${n}failed: target is readonly.`, /* @__PURE__ */ j(this));
		}
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Lt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ j(r), a = /* @__PURE__ */ j(n);
			e || (le(n, a) && k(i, "get", n), k(i, "get", a));
			let { has: o } = Pt(i), s = t ? Nt : e ? on : an;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && k(/* @__PURE__ */ j(t), "iterate", ct), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ j(n), i = /* @__PURE__ */ j(t);
			return e || (le(t, i) && k(r, "has", t), k(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ j(a), s = t ? Nt : e ? on : an;
			return !e && k(o, "iterate", ct), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: It("add"),
		set: It("set"),
		delete: It("delete"),
		clear: It("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ j(this), r = Pt(n), i = /* @__PURE__ */ j(e), a = !t && !/* @__PURE__ */ A(e) && !/* @__PURE__ */ tn(e) ? i : e;
			return r.has.call(n, a) || le(e, a) && r.has.call(n, e) || le(i, a) && r.has.call(n, i) || (n.add(a), dt(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ A(n) || /* @__PURE__ */ tn(n) || (n = /* @__PURE__ */ j(n));
			let r = /* @__PURE__ */ j(this), { has: i, get: a } = Pt(r), o = i.call(r, e);
			o ? process.env.NODE_ENV !== "production" && Ut(r, i, e) : (e = /* @__PURE__ */ j(e), o = i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? le(n, s) && dt(r, "set", e, n, s) : dt(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ j(this), { has: n, get: r } = Pt(t), i = n.call(t, e);
			i ? process.env.NODE_ENV !== "production" && Ut(t, n, e) : (e = /* @__PURE__ */ j(e), i = n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && dt(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ j(this), t = e.size !== 0, n = process.env.NODE_ENV === "production" ? void 0 : f(e) ? new Map(e) : new Set(e), r = e.clear();
			return t && dt(e, "clear", void 0, void 0, n), r;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Ft(r, e, t);
	}), n;
}
function Rt(e, t) {
	let n = Lt(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var zt = { get: /* @__PURE__ */ Rt(!1, !1) }, Bt = { get: /* @__PURE__ */ Rt(!1, !0) }, Vt = { get: /* @__PURE__ */ Rt(!0, !1) }, Ht = { get: /* @__PURE__ */ Rt(!0, !0) };
function Ut(e, t, n) {
	let r = /* @__PURE__ */ j(n);
	if (r !== n && t.call(e, r)) {
		let t = ee(e);
		Fe(`Reactive ${t} contains both the raw and reactive versions of the same object${t === "Map" ? " as keys" : ""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`);
	}
}
var Wt = /* @__PURE__ */ new WeakMap(), Gt = /* @__PURE__ */ new WeakMap(), Kt = /* @__PURE__ */ new WeakMap(), qt = /* @__PURE__ */ new WeakMap();
function Jt(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function Yt(e) {
	return /* @__PURE__ */ tn(e) ? e : $t(e, !1, kt, zt, Wt);
}
// @__NO_SIDE_EFFECTS__
function Xt(e) {
	return $t(e, !1, jt, Bt, Gt);
}
// @__NO_SIDE_EFFECTS__
function Zt(e) {
	return $t(e, !0, At, Vt, Kt);
}
// @__NO_SIDE_EFFECTS__
function Qt(e) {
	return $t(e, !0, Mt, Ht, qt);
}
function $t(e, t, n, r, i) {
	if (!v(e)) return process.env.NODE_ENV !== "production" && Fe(`value cannot be made ${t ? "readonly" : "reactive"}: ${String(e)}`), e;
	if (e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Jt(ee(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function en(e) {
	return /* @__PURE__ */ tn(e) ? /* @__PURE__ */ en(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function tn(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function A(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function nn(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function j(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ j(t) : e;
}
function rn(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && E(e, "__v_skip", !0), e;
}
var an = (e) => v(e) ? /* @__PURE__ */ Yt(e) : e, on = (e) => v(e) ? /* @__PURE__ */ Zt(e) : e;
// @__NO_SIDE_EFFECTS__
function M(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function sn(e) {
	return cn(e, !1);
}
function cn(e, t) {
	return /* @__PURE__ */ M(e) ? e : new ln(e, t);
}
var ln = class {
	constructor(e, t) {
		this.dep = new at(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ j(e), this._value = t ? e : an(e), this.__v_isShallow = t;
	}
	get value() {
		return process.env.NODE_ENV === "production" ? this.dep.track() : this.dep.track({
			target: this,
			type: "get",
			key: "value"
		}), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ A(e) || /* @__PURE__ */ tn(e);
		e = n ? e : /* @__PURE__ */ j(e), le(e, t) && (this._rawValue = e, this._value = n ? e : an(e), process.env.NODE_ENV === "production" ? this.dep.trigger() : this.dep.trigger({
			target: this,
			type: "set",
			key: "value",
			newValue: e,
			oldValue: t
		}));
	}
};
function un(e) {
	return /* @__PURE__ */ M(e) ? e.value : e;
}
var dn = {
	get: (e, t, n) => t === "__v_raw" ? e : un(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ M(i) && !/* @__PURE__ */ M(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function fn(e) {
	return /* @__PURE__ */ en(e) ? e : new Proxy(e, dn);
}
var pn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new at(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = rt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && O !== this) return Ue(this, !0), !0;
		process.env.NODE_ENV;
	}
	get value() {
		let e = process.env.NODE_ENV === "production" ? this.dep.track() : this.dep.track({
			target: this,
			type: "get",
			key: "value"
		});
		return Ye(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter ? this.setter(e) : process.env.NODE_ENV !== "production" && Fe("Write operation failed: computed value is readonly");
	}
};
// @__NO_SIDE_EFFECTS__
function mn(e, t, n = !1) {
	let r, i;
	h(e) ? r = e : (r = e.get, i = e.set);
	let a = new pn(r, i, n);
	return process.env.NODE_ENV !== "production" && t && !n && (a.onTrack = t.onTrack, a.onTrigger = t.onTrigger), a;
}
var hn = {}, gn = /* @__PURE__ */ new WeakMap(), _n = void 0;
function vn(e, t = !1, n = _n) {
	if (n) {
		let t = gn.get(n);
		t || gn.set(n, t = []), t.push(e);
	} else process.env.NODE_ENV !== "production" && !t && Fe("onWatcherCleanup() was called when there was no active watcher to associate with.");
}
function yn(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => {
		(i.onWarn || Fe)("Invalid watch source: ", e, "A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.");
	}, m = (e) => o ? e : /* @__PURE__ */ A(e) || o === !1 || o === 0 ? bn(e, 1) : bn(e), g, _, v, y, b = !1, x = !1;
	if (/* @__PURE__ */ M(e) ? (_ = () => e.value, b = /* @__PURE__ */ A(e)) : /* @__PURE__ */ en(e) ? (_ = () => m(e), b = !0) : d(e) ? (x = !0, b = e.some((e) => /* @__PURE__ */ en(e) || /* @__PURE__ */ A(e)), _ = () => e.map((e) => {
		if (/* @__PURE__ */ M(e)) return e.value;
		if (/* @__PURE__ */ en(e)) return m(e);
		if (h(e)) return f ? f(e, 2) : e();
		process.env.NODE_ENV !== "production" && p(e);
	})) : h(e) ? _ = n ? f ? () => f(e, 2) : e : () => {
		if (v) {
			et();
			try {
				v();
			} finally {
				tt();
			}
		}
		let t = _n;
		_n = g;
		try {
			return f ? f(e, 3, [y]) : e(y);
		} finally {
			_n = t;
		}
	} : (_ = r, process.env.NODE_ENV !== "production" && p(e)), n && o) {
		let e = _, t = o === !0 ? Infinity : o;
		_ = () => bn(e(), t);
	}
	let ee = Le(), S = () => {
		g.stop(), ee && ee.active && c(ee.effects, g);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			try {
				return e(...t);
			} finally {
				S();
			}
		};
	}
	let C = x ? Array(e.length).fill(hn) : hn, te = (e) => {
		if (g.flags & 1 && (g.dirty || e)) {
			if (n) {
				let t = g.run();
				if (e || o || b || (x ? t.some((e, t) => le(e, C[t])) : le(t, C))) {
					let e = _n;
					et();
					try {
						v && v(), _n = g;
						let e = [
							t,
							C === hn ? void 0 : x && C[0] === hn ? [] : C,
							y
						];
						C = t, f ? f(n, 3, e) : n(...e);
					} finally {
						_n = e, tt();
					}
				}
			} else g.run();
		}
	};
	return u && u(te), g = new ze(_), g.scheduler = l ? () => l(te, !1) : te, y = (e) => vn(e, !1, g), v = g.onStop = () => {
		let e = gn.get(g);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			gn.delete(g);
		}
	}, process.env.NODE_ENV !== "production" && (g.onTrack = i.onTrack, g.onTrigger = i.onTrigger), n ? a ? te(!0) : C = g.run() : l ? l(te.bind(null, !0), !0) : g.run(), S.pause = g.pause.bind(g), S.resume = g.resume.bind(g), S.stop = S, S;
}
function bn(e, t = Infinity, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ M(e)) bn(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) bn(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		bn(e, t, n);
	});
	else if (S(e)) {
		for (let r in e) bn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && bn(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var xn = [];
function Sn(e) {
	xn.push(e);
}
function Cn() {
	xn.pop();
}
var wn = !1;
function N(e, ...t) {
	if (wn) return;
	wn = !0, et();
	let n = xn.length ? xn[xn.length - 1].component : null, r = n && n.appContext.config.warnHandler, i = Tn();
	if (r) jn(r, n, 11, [
		e + t.map((e) => e.toString?.call(e) ?? JSON.stringify(e)).join(""),
		n && n.proxy,
		i.map(({ vnode: e }) => `at <${ss(n, e.type)}>`).join("\n"),
		i
	]);
	else {
		let n = [`[Vue warn]: ${e}`, ...t];
		i.length && n.push("\n", ...En(i)), console.warn(...n);
	}
	tt(), wn = !1;
}
function Tn() {
	let e = xn[xn.length - 1];
	if (!e) return [];
	let t = [];
	for (; e;) {
		let n = t[0];
		n && n.vnode === e ? n.recurseCount++ : t.push({
			vnode: e,
			recurseCount: 0
		});
		let r = e.component && e.component.parent;
		e = r && r.vnode;
	}
	return t;
}
function En(e) {
	let t = [];
	return e.forEach((e, n) => {
		t.push(...n === 0 ? [] : ["\n"], ...Dn(e));
	}), t;
}
function Dn({ vnode: e, recurseCount: t }) {
	let n = t > 0 ? `... (${t} recursive calls)` : "", r = e.component ? e.component.parent == null : !1, i = ` at <${ss(e.component, e.type, r)}`, a = ">" + n;
	return e.props ? [
		i,
		...On(e.props),
		a
	] : [i + a];
}
function On(e) {
	let t = [], n = Object.keys(e);
	return n.slice(0, 3).forEach((n) => {
		t.push(...kn(n, e[n]));
	}), n.length > 3 && t.push(" ..."), t;
}
function kn(e, t, n) {
	return g(t) ? (t = JSON.stringify(t), n ? t : [`${e}=${t}`]) : typeof t == "number" || typeof t == "boolean" || t == null ? n ? t : [`${e}=${t}`] : /* @__PURE__ */ M(t) ? (t = kn(e, /* @__PURE__ */ j(t.value), !0), n ? t : [
		`${e}=Ref<`,
		t,
		">"
	]) : h(t) ? [`${e}=fn${t.name ? `<${t.name}>` : ""}`] : (t = /* @__PURE__ */ j(t), n ? t : [`${e}=`, t]);
}
var An = {
	sp: "serverPrefetch hook",
	bc: "beforeCreate hook",
	c: "created hook",
	bm: "beforeMount hook",
	m: "mounted hook",
	bu: "beforeUpdate hook",
	u: "updated",
	bum: "beforeUnmount hook",
	um: "unmounted hook",
	a: "activated hook",
	da: "deactivated hook",
	ec: "errorCaptured hook",
	rtc: "renderTracked hook",
	rtg: "renderTriggered hook",
	0: "setup function",
	1: "render function",
	2: "watcher getter",
	3: "watcher callback",
	4: "watcher cleanup function",
	5: "native event handler",
	6: "component event handler",
	7: "vnode hook",
	8: "directive hook",
	9: "transition hook",
	10: "app errorHandler",
	11: "app warnHandler",
	12: "ref function",
	13: "async component loader",
	14: "scheduler flush",
	15: "component update",
	16: "app unmount cleanup function"
};
function jn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		Nn(e, t, n);
	}
}
function Mn(e, t, n, r) {
	if (h(e)) {
		let i = jn(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			Nn(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Mn(e[a], t, n, r));
		return i;
	}
	process.env.NODE_ENV !== "production" && N(`Invalid value type passed to callWithAsyncErrorHandling(): ${typeof e}`);
}
function Nn(e, n, r, i = !0, a = !1) {
	let o = n ? n.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: c } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, o = process.env.NODE_ENV === "production" ? `https://vuejs.org/error-reference/#runtime-${r}` : An[r];
		for (; t;) {
			let n = t.ec;
			if (n && !t.isUnmounted && (!a || t.scope.active)) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, o) === !1) return;
			}
			t = t.parent;
		}
		if (s) {
			et(), jn(s, null, 10, [
				e,
				i,
				o
			]), tt();
			return;
		}
	}
	Pn(e, r, o, i, c);
}
function Pn(e, t, n, r = !0, i = !1) {
	if (process.env.NODE_ENV !== "production") {
		let i = An[t];
		if (n && Sn(n), N(`Unhandled error${i ? ` during execution of ${i}` : ""}`), n && Cn(), r) throw e;
		console.error(e);
	} else if (i) throw e;
	else console.error(e);
}
var P = [], Fn = -1, In = [], Ln = null, Rn = 0, zn = /* @__PURE__ */ Promise.resolve(), Bn = null, Vn = 100;
function Hn(e) {
	let t = Bn || zn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Un(e) {
	let t = Fn + 1, n = P.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = P[r], a = Zn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Wn(e) {
	if (!(e.flags & 1)) {
		let t = Zn(e), n = P[P.length - 1];
		!n || !(e.flags & 2) && t >= Zn(n) ? P.push(e) : P.splice(Un(t), 0, e), e.flags |= 1, Gn();
	}
}
function Gn() {
	Bn ||= zn.then(Qn);
}
function Kn(e) {
	if (!d(e)) Ln && e.id === -1 ? Ln.splice(Rn + 1, 0, e) : e.flags & 1 || (In.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) In.push(e[t]);
	Gn();
}
function qn(e, t, n, r = Fn + 1) {
	for (process.env.NODE_ENV !== "production" && (n ||= /* @__PURE__ */ new Map()); r < P.length; r++) {
		let i = P[r];
		if (i && i.flags & 2) {
			if (e && i.id !== e.uid || t !== void 0 && !(i.id >= t) || process.env.NODE_ENV !== "production" && $n(n, i)) continue;
			P.splice(r, 1), r = e ? r - 1 : Fn, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
		}
	}
}
function Jn(e, t, n = 0) {
	if (In.length) {
		let r = In, i = 0;
		if (t) {
			r = [];
			for (let e = 0; e < In.length; e++) {
				let a = In[e];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? In[i++] = a : r.push(a);
			}
		}
		let a = [...new Set(r)].sort((e, t) => Zn(e) - Zn(t));
		if (In.length = i, Ln) {
			for (let e = 0; e < a.length; e++) Ln.push(a[e]);
			return;
		}
		for (Ln = a, process.env.NODE_ENV !== "production" && (e ||= /* @__PURE__ */ new Map()), Rn = 0; Rn < Ln.length; Rn++) {
			let t = Ln[Rn];
			process.env.NODE_ENV !== "production" && $n(e, t) || (t.flags & 4 && (t.flags &= -2), t.flags & 8 || t(), t.flags &= -2);
		}
		Ln = null, Rn = 0;
	}
}
var Yn = !1;
function Xn(e, t) {
	if (Yn) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(In);
	e(), Yn = !0;
	try {
		qn(void 0, t), Jn(void 0, n, t);
	} finally {
		Yn = !1;
	}
}
var Zn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function Qn(e) {
	process.env.NODE_ENV !== "production" && (e ||= /* @__PURE__ */ new Map());
	let t = process.env.NODE_ENV === "production" ? r : (t) => $n(e, t);
	try {
		for (Fn = 0; Fn < P.length; Fn++) {
			let e = P[Fn];
			if (e && !(e.flags & 8)) {
				if (process.env.NODE_ENV !== "production" && t(e)) continue;
				e.flags & 4 && (e.flags &= -2), jn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2);
			}
		}
	} finally {
		for (; Fn < P.length; Fn++) {
			let e = P[Fn];
			e && (e.flags &= -2);
		}
		Fn = -1, P.length = 0, Jn(e), Bn = null, (P.length || In.length) && Qn(e);
	}
}
function $n(e, t) {
	let n = e.get(t) || 0;
	if (n > Vn) {
		let e = t.i, n = e && os(e.type);
		return Nn(`Maximum recursive updates exceeded${n ? ` in component <${n}>` : ""}. This means you have a reactive effect that is mutating its own dependencies and thus recursively triggering itself. Possible sources include component template, render function, updated hook or watcher source function.`, null, 10), !0;
	}
	return e.set(t, n + 1), !1;
}
var F = !1, er = (e) => {
	try {
		return F;
	} finally {
		F = e;
	}
}, tr = /* @__PURE__ */ new Map();
process.env.NODE_ENV !== "production" && (me().__VUE_HMR_RUNTIME__ = {
	createRecord: ur(ar),
	rerender: ur(sr),
	reload: ur(cr)
});
var nr = /* @__PURE__ */ new Map();
function rr(e) {
	let t = e.type.__hmrId, n = nr.get(t);
	n ||= (ar(t, e.type), nr.get(t)), n.instances.add(e);
}
function ir(e) {
	nr.get(e.type.__hmrId).instances.delete(e);
}
function ar(e, t) {
	return !nr.has(e) && (nr.set(e, {
		initialDef: or(t),
		instances: /* @__PURE__ */ new Set()
	}), !0);
}
function or(e) {
	return cs(e) ? e.__vccOpts : e;
}
function sr(e, t) {
	let n = nr.get(e);
	n && (n.initialDef.render = t, [...n.instances].forEach((e) => {
		t && (e.render = t, or(e.type).render = t), e.renderCache = [], F = !0, e.job.flags & 8 || e.update(), F = !1;
	}));
}
function cr(e, t) {
	let n = nr.get(e);
	if (!n) return;
	t = or(t), lr(n.initialDef, t);
	let i = [...n.instances];
	for (let e = 0; e < i.length; e++) {
		let a = i[e], o = or(a.type), s = tr.get(o);
		if (s || (o !== n.initialDef && lr(o, t), tr.set(o, s = /* @__PURE__ */ new Set())), s.add(a), a.appContext.propsCache.delete(a.type), a.appContext.emitsCache.delete(a.type), a.appContext.optionsCache.delete(a.type), a.ceReload) s.add(a), a.ceReload(t.styles), s.delete(a);
		else if (a.parent) {
			let e = () => {
				if (!a.scope.active) return;
				let t = a.asyncDep && !a.asyncResolved ? a : $a(a.parent);
				if (t) t.asyncDep.catch(r).then(() => {
					a.scope.active && (t.asyncResolved || !t.scope.active) && Wn(e);
				});
				else {
					s = tr.get(o), s || tr.set(o, s = /* @__PURE__ */ new Set()), s.add(a), F = !0;
					try {
						a.parent.update();
					} finally {
						F = !1, s.delete(a), Kn(() => tr.clear());
					}
				}
			};
			Wn(e);
		} else a.appContext.reload ? a.appContext.reload() : typeof window < "u" ? window.location.reload() : console.warn("[HMR] Root or manually mounted instance modified. Full reload required.");
		a.root.ce && a !== a.root && a.root.ce._removeChildStyle(o);
	}
	Kn(() => {
		tr.clear();
	});
}
function lr(e, t) {
	s(e, t);
	for (let n in e) n !== "__file" && !(n in t) && delete e[n];
}
function ur(e) {
	return (t, n) => {
		try {
			return e(t, n);
		} catch (e) {
			console.error(e), console.warn("[HMR] Something went wrong during Vue component hot-reload. Full reload required.");
		}
	};
}
var dr, fr = [], pr = !1;
function mr(e, ...t) {
	dr ? dr.emit(e, ...t) : pr || fr.push({
		event: e,
		args: t
	});
}
function hr(e, t) {
	dr = e, dr ? (dr.enabled = !0, fr.forEach(({ event: e, args: t }) => dr.emit(e, ...t)), fr = []) : typeof window < "u" && window.HTMLElement && !(window.navigator?.userAgent)?.includes("jsdom") ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((e) => {
		hr(e, t);
	}), setTimeout(() => {
		dr || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, pr = !0, fr = []);
	}, 3e3)) : (pr = !0, fr = []);
}
function gr(e, t) {
	mr("app:init", e, t, {
		Fragment: ao,
		Text: oo,
		Comment: so,
		Static: co
	});
}
function _r(e) {
	mr("app:unmount", e);
}
var vr = /* @__PURE__ */ Sr("component:added"), yr = /* @__PURE__ */ Sr("component:updated"), br = /* @__PURE__ */ Sr("component:removed"), xr = (e) => {
	dr && typeof dr.cleanupBuffer == "function" && !dr.cleanupBuffer(e) && br(e);
};
// @__NO_SIDE_EFFECTS__
function Sr(e) {
	return (t) => {
		mr(e, t.appContext.app, t.uid, t.parent ? t.parent.uid : void 0, t);
	};
}
var Cr = /* @__PURE__ */ Tr("perf:start"), wr = /* @__PURE__ */ Tr("perf:end");
function Tr(e) {
	return (t, n, r) => {
		mr(e, t.appContext.app, t.uid, t, n, r);
	};
}
function Er(e, t, n) {
	mr("component:emit", e.appContext.app, e, t, n);
}
var I = null, Dr = null;
function Or(e) {
	let t = I;
	return I = e, Dr = e && e.type.__scopeId || null, t;
}
function kr(e, t = I, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && mo(-1);
		let i = Or(t), a = lo.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = lo.length; e > a; e--) fo();
			Or(i), r._d && mo(1);
		}
		return process.env.NODE_ENV !== "production" && yr(t), o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Ar(e) {
	ne(e) && N("Do not use built-in directive ids as custom directive id: " + e);
}
function jr(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let c = 0; c < a.length; c++) {
		let l = a[c];
		o ? l.oldValue = o[c].value : r === "mounted" && l.oldValue !== void 0 && (l = s({}, l, { oldValue: void 0 }));
		let u = l.dir[r];
		u && (et(), Mn(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), tt());
	}
}
function Mr(e, t) {
	if (process.env.NODE_ENV !== "production" && (!B || B.isMounted) && N("provide() can only be used inside setup()."), B) {
		let n = B.provides, r = B.parent && B.parent.provides;
		r === n && (n = B.provides = Object.create(r)), n[e] = t;
	}
}
function Nr(e, t, n = !1) {
	let r = zo();
	if (r || Ji) {
		let i = Ji ? Ji._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
		process.env.NODE_ENV !== "production" && N(`injection "${String(e)}" not found.`);
	} else process.env.NODE_ENV !== "production" && N("inject() can only be used inside setup() or functional components.");
}
var Pr = /* @__PURE__ */ Symbol.for("v-scx"), Fr = () => {
	{
		let e = Nr(Pr);
		return e || process.env.NODE_ENV !== "production" && N("Server rendering context not provided. Make sure to only call useSSRContext() conditionally in the server build."), e;
	}
};
function Ir(e, t, n) {
	return process.env.NODE_ENV !== "production" && !h(t) && N("`watch(fn, options?)` signature has been moved to a separate API. Use `watchEffect(fn, options?)` instead. `watch` now only supports `watch(source, cb, options?) signature."), Lr(e, t, n);
}
function Lr(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i;
	process.env.NODE_ENV !== "production" && !n && (a !== void 0 && N("watch() \"immediate\" option is only respected when using the watch(source, callback, options?) signature."), o !== void 0 && N("watch() \"deep\" option is only respected when using the watch(source, callback, options?) signature."), l !== void 0 && N("watch() \"once\" option is only respected when using the watch(source, callback, options?) signature."));
	let u = s({}, i);
	process.env.NODE_ENV !== "production" && (u.onWarn = N);
	let d = n && a || !n && c !== "post", f;
	if (qo) {
		if (c === "sync") {
			let e = Fr();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = B;
	u.call = (e, t, n) => Mn(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, R(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : Wn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = yn(e, n, u);
	return qo && (f ? f.push(h) : d && h()), h;
}
function Rr(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? zr(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = Ho(this), s = Lr(i, a.bind(r), n);
	return o(), s;
}
function zr(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Br = /* @__PURE__ */ Symbol("_vte"), Vr = (e) => e.__isTeleport, Hr = /* @__PURE__ */ Symbol("_leaveCb");
function Ur(e) {
	let t = e[0];
	if (e.length > 1) {
		let n = !1;
		for (let r of e) if (r.type !== so) {
			if (process.env.NODE_ENV !== "production" && n) {
				N("<transition> can only be used on a single element or component. Use <transition-group> for lists.");
				break;
			}
			if (t = r, n = !0, process.env.NODE_ENV === "production") break;
		}
	}
	return t;
}
function Wr(e) {
	if (!ti(e)) return Vr(e.type) && e.children ? Ur(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function Gr(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Gr(Vr(n.type) && Wr(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && Gr(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === ao && d(e.children)) {
		let n = ia(e.children, !1);
		n && Gr(n, t);
	}
}
function Kr(e) {
	if (e.component) return Kr(e.component.subTree);
	if (e.type === ao) {
		let t = d(e.children) && ia(e.children, !1);
		return t ? Kr(t) : void 0;
	}
	if (e.type !== so) return e;
}
// @__NO_SIDE_EFFECTS__
function qr(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function Jr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
var Yr = /* @__PURE__ */ new WeakSet();
function Xr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Zr = /* @__PURE__ */ new WeakMap();
function Qr(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => Qr(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (ei(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && Qr(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? rs(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e;
	if (process.env.NODE_ENV !== "production" && !f) {
		N("Missing ref owner context. ref cannot be used on hoisted vnodes. A vnode with ref must be created inside the render function.");
		return;
	}
	let m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ j(v), b = v === t ? i : (e) => process.env.NODE_ENV !== "production" && (u(y, e) && !/* @__PURE__ */ M(y[e]) && N(`Template ref "${e}" used on a non-ref value. It will not work in the production build.`), Yr.has(y[e])) || Xr(_, e) ? !1 : u(y, e), x = (e, t) => !(process.env.NODE_ENV !== "production" && Yr.has(e) || t && Xr(_, t));
	if (m != null && m !== p) {
		if ($r(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ M(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) jn(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ M(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n ? (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l)) : process.env.NODE_ENV !== "production" && N("Invalid template ref type:", p, `(${typeof p})`);
			};
			if (l) {
				let t = () => {
					i(), Zr.delete(e);
				};
				t.id = -1, Zr.set(e, t), R(t, r);
			} else $r(e), i();
		} else process.env.NODE_ENV !== "production" && N("Invalid template ref type:", p, `(${typeof p})`);
	}
}
function $r(e) {
	let t = Zr.get(e);
	t && (t.flags |= 8, Zr.delete(e));
}
me().requestIdleCallback, me().cancelIdleCallback;
var ei = (e) => !!e.type.__asyncLoader, ti = (e) => e.type.__isKeepAlive;
function ni(e, t) {
	ii(e, "a", t);
}
function ri(e, t) {
	ii(e, "da", t);
}
function ii(e, t, n = B) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (oi(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) ti(e.parent.vnode) && ai(r, t, n, e), e = e.parent;
	}
}
function ai(e, t, n, r) {
	let i = oi(t, e, r, !0), a = oi("um", () => c(r[t], i), n);
	a.flags = 16;
}
function oi(e, t, n = B, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			et();
			let i = Ho(n), a = Mn(t, n, e, r);
			return i(), tt(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
	process.env.NODE_ENV !== "production" && N(`${ce(An[e].replace(/ hook$/, ""))} is called when there is no active component instance to be associated with. Lifecycle injection APIs can only be used during execution of setup(). If you are using async setup(), make sure to register lifecycle hooks before the first await statement.`);
}
var si = (e) => (t, n = B) => {
	qo && e !== "sp" || oi(e, (...e) => t(...e), n);
}, ci = si("bm"), li = si("m"), ui = si("bu"), di = si("u"), fi = si("bum"), pi = si("um"), mi = si("sp"), hi = si("rtg"), gi = si("rtc");
function _i(e, t = B) {
	oi("ec", e, t);
}
var vi = /* @__PURE__ */ Symbol.for("v-ndc"), yi = (e) => e ? Ko(e) ? rs(e) : yi(e.parent) : null, bi = (e) => {
	let t = !1;
	for (;;) {
		if (e.patchFlag > 0 && e.patchFlag & 2048) {
			let n = ia(e.children);
			if (!n) return;
			e = n, t = !0;
			continue;
		}
		let n = e.component;
		if (n && n.subTree) {
			e = n.subTree;
			continue;
		}
		let r = e.suspense;
		if (r && r.activeBranch) e = r.activeBranch;
		else return t ? e.el : void 0;
	}
}, xi = (e) => {
	let t = e.subTree && bi(e.subTree);
	return t === void 0 ? e.vnode.el : t;
}, Si = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => process.env.NODE_ENV === "production" ? e.vnode.el : xi(e),
	$data: (e) => e.data,
	$props: (e) => process.env.NODE_ENV === "production" ? e.props : /* @__PURE__ */ Qt(e.props),
	$attrs: (e) => process.env.NODE_ENV === "production" ? e.attrs : /* @__PURE__ */ Qt(e.attrs),
	$slots: (e) => process.env.NODE_ENV === "production" ? e.slots : /* @__PURE__ */ Qt(e.slots),
	$refs: (e) => process.env.NODE_ENV === "production" ? e.refs : /* @__PURE__ */ Qt(e.refs),
	$parent: (e) => yi(e.parent),
	$root: (e) => yi(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Ii(e),
	$forceUpdate: (e) => e.f ||= () => {
		Wn(e.update);
	},
	$nextTick: (e) => e.n ||= Hn.bind(e.proxy),
	$watch: (e) => Rr.bind(e)
}), Ci = (e) => e === "_" || e === "$", wi = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), Ti = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (process.env.NODE_ENV !== "production" && n === "__isVue") return !0;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (wi(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else ji && (s[n] = 0);
		}
		let d = Si[n], f, p;
		if (d) return n === "$attrs" ? (k(e.attrs, "get", ""), process.env.NODE_ENV !== "production" && ta()) : process.env.NODE_ENV !== "production" && n === "$slots" && k(e, "get", n), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
		process.env.NODE_ENV !== "production" && I && (!g(n) || n.indexOf("__v") !== 0) && (a !== t && Ci(n[0]) && u(a, n) ? N(`Property ${JSON.stringify(n)} must be accessed via $data because it starts with a reserved character ("$" or "_") and is not proxied on the render context.`) : e === I && N(`Property ${JSON.stringify(n)} was accessed during render but is not defined on instance.`));
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return wi(a, n) ? (a[n] = r, !0) : process.env.NODE_ENV !== "production" && a.__isScriptSetup && u(a, n) ? (N(`Cannot mutate <script setup> binding "${n}" from Options API.`), !1) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) ? (process.env.NODE_ENV !== "production" && N(`Attempting to mutate prop "${n}". Props are readonly.`), !1) : n[0] === "$" && n.slice(1) in e ? (process.env.NODE_ENV !== "production" && N(`Attempting to mutate public property "${n}". Properties starting with $ are reserved and readonly.`), !1) : (process.env.NODE_ENV !== "production" && n in e.appContext.config.globalProperties ? Object.defineProperty(o, n, {
			enumerable: !0,
			configurable: !0,
			value: r
		}) : o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || wi(n, c) || u(o, c) || u(i, c) || u(Si, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
process.env.NODE_ENV !== "production" && (Ti.ownKeys = (e) => (N("Avoid app logic that relies on enumerating keys on a component instance. The keys will be empty in production mode to avoid performance overhead."), Reflect.ownKeys(e)));
function Ei(e) {
	let t = {};
	return Object.defineProperty(t, "_", {
		configurable: !0,
		enumerable: !1,
		get: () => e
	}), Object.keys(Si).forEach((n) => {
		Object.defineProperty(t, n, {
			configurable: !0,
			enumerable: !1,
			get: () => Si[n](e),
			set: r
		});
	}), t;
}
function Di(e) {
	let { ctx: t, propsOptions: [n] } = e;
	n && Object.keys(n).forEach((n) => {
		Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => e.props[n],
			set: r
		});
	});
}
function Oi(e) {
	let { ctx: t, setupState: n } = e;
	Object.keys(/* @__PURE__ */ j(n)).forEach((e) => {
		if (!n.__isScriptSetup) {
			if (Ci(e[0])) {
				N(`setup() return property ${JSON.stringify(e)} should not start with "$" or "_" which are reserved prefixes for Vue internals.`);
				return;
			}
			Object.defineProperty(t, e, {
				enumerable: !0,
				configurable: !0,
				get: () => n[e],
				set: r
			});
		}
	});
}
function ki(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function Ai() {
	let e = /* @__PURE__ */ Object.create(null);
	return (t, n) => {
		e[n] ? N(`${t} property "${n}" is already defined in ${e[n]}.`) : e[n] = t;
	};
}
var ji = !0;
function Mi(e) {
	let t = Ii(e), n = e.proxy, i = e.ctx;
	ji = !1, t.beforeCreate && Pi(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: b, deactivated: x, beforeDestroy: ee, beforeUnmount: S, destroyed: C, unmounted: te, render: ne, renderTracked: re, renderTriggered: ie, errorCaptured: ae, serverPrefetch: w, expose: oe, inheritAttrs: T, components: se, directives: ce, filters: le } = t, ue = process.env.NODE_ENV === "production" ? null : Ai();
	if (process.env.NODE_ENV !== "production") {
		let [t] = e.propsOptions;
		if (t) for (let e in t) ue("Props", e);
	}
	if (u && Ni(u, i, ue), s) for (let e in s) {
		let t = s[e];
		h(t) ? (process.env.NODE_ENV === "production" ? i[e] = t.bind(n) : Object.defineProperty(i, e, {
			value: t.bind(n),
			configurable: !0,
			enumerable: !0,
			writable: !0
		}), process.env.NODE_ENV !== "production" && ue("Methods", e)) : process.env.NODE_ENV !== "production" && N(`Method "${e}" has type "${typeof t}" in the component definition. Did you reference the function correctly?`);
	}
	if (a) {
		process.env.NODE_ENV !== "production" && !h(a) && N("The data option must be a function. Plain object usage is no longer supported.");
		let t = a.call(n, n);
		if (process.env.NODE_ENV !== "production" && y(t) && N("data() returned a Promise - note data() cannot be async; If you intend to perform data fetching before component renders, use async setup() + <Suspense>."), !v(t)) process.env.NODE_ENV !== "production" && N("data() should return an object.");
		else if (e.data = /* @__PURE__ */ Yt(t), process.env.NODE_ENV !== "production") for (let e in t) ue("Data", e), Ci(e[0]) || Object.defineProperty(i, e, {
			configurable: !0,
			enumerable: !0,
			get: () => t[e],
			set: r
		});
	}
	if (ji = !0, o) for (let e in o) {
		let t = o[e], a = h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r;
		process.env.NODE_ENV !== "production" && a === r && N(`Computed property "${e}" has no getter.`);
		let s = ls({
			get: a,
			set: !h(t) && h(t.set) ? t.set.bind(n) : process.env.NODE_ENV === "production" ? r : () => {
				N(`Write operation failed: computed property "${e}" is readonly.`);
			}
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => s.value,
			set: (e) => s.value = e
		}), process.env.NODE_ENV !== "production" && ue("Computed", e);
	}
	if (c) for (let e in c) Fi(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			Mr(t, e[t]);
		});
	}
	f && Pi(f, e, "c");
	function E(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (E(ci, p), E(li, m), E(ui, g), E(di, _), E(ni, b), E(ri, x), E(_i, ae), E(gi, re), E(hi, ie), E(fi, S), E(pi, te), E(mi, w), d(oe)) {
		if (oe.length) {
			let t = e.exposed ||= {};
			oe.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	ne && e.render === r && (e.render = ne), T != null && (e.inheritAttrs = T), se && (e.components = se), ce && (e.directives = ce), w && Jr(e);
}
function Ni(e, t, n = r) {
	d(e) && (e = Vi(e));
	for (let r in e) {
		let i = e[r], a;
		a = v(i) ? "default" in i ? Nr(i.from || r, i.default, !0) : Nr(i.from || r) : Nr(i), /* @__PURE__ */ M(a) ? Object.defineProperty(t, r, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		}) : t[r] = a, process.env.NODE_ENV !== "production" && n("Inject", r);
	}
}
function Pi(e, t, n) {
	Mn(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Fi(e, t, n, r) {
	let i = r.includes(".") ? zr(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) ? Ir(i, n) : process.env.NODE_ENV !== "production" && N(`Invalid watch handler specified by key "${e}"`, n);
	} else if (h(e)) Ir(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => Fi(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) ? Ir(i, r, e) : process.env.NODE_ENV !== "production" && N(`Invalid watch handler specified by key "${e.handler}"`, r);
		}
	} else process.env.NODE_ENV !== "production" && N(`Invalid watch option: "${r}"`, e);
}
function Ii(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Li(c, e, o, !0)), Li(c, t, o)), v(t) && a.set(t, c), c;
}
function Li(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Li(e, a, n, !0), i && i.forEach((t) => Li(e, t, n, !0));
	for (let i in t) if (r && i === "expose") process.env.NODE_ENV !== "production" && N("\"expose\" option is ignored when declared in mixins or extends. It should only be declared in the base component itself.");
	else {
		let r = Ri[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Ri = {
	data: zi,
	props: Ui,
	emits: Ui,
	methods: Hi,
	computed: Hi,
	beforeCreate: L,
	created: L,
	beforeMount: L,
	mounted: L,
	beforeUpdate: L,
	updated: L,
	beforeDestroy: L,
	beforeUnmount: L,
	destroyed: L,
	unmounted: L,
	activated: L,
	deactivated: L,
	errorCaptured: L,
	serverPrefetch: L,
	components: Hi,
	directives: Hi,
	watch: Wi,
	provide: zi,
	inject: Bi
};
function zi(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function Bi(e, t) {
	return Hi(Vi(e), Vi(t));
}
function Vi(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function L(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Hi(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ui(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), ki(e), ki(t ?? {})) : t;
}
function Wi(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = L(e[r], t[r]);
	return n;
}
function Gi() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Ki = 0;
function qi(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (process.env.NODE_ENV !== "production" && N("root props passed to app.mount() must be an object."), r = null);
		let i = Gi(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: Ki++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: ds,
			get config() {
				return i.config;
			},
			set config(e) {
				process.env.NODE_ENV !== "production" && N("app.config cannot be replaced. Modify individual options instead.");
			},
			use(e, ...t) {
				return a.has(e) ? process.env.NODE_ENV !== "production" && N("Plugin has already been applied to target app.") : e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) ? (a.add(e), e(l, ...t)) : process.env.NODE_ENV !== "production" && N("A plugin must either be a function or an object with an \"install\" function."), l;
			},
			mixin(e) {
				return i.mixins.includes(e) ? process.env.NODE_ENV !== "production" && N("Mixin has already been applied to target app" + (e.name ? `: ${e.name}` : "")) : i.mixins.push(e), l;
			},
			component(e, t) {
				return process.env.NODE_ENV !== "production" && Go(e, i.config), t ? (process.env.NODE_ENV !== "production" && i.components[e] && N(`Component "${e}" has already been registered in target app.`), i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return process.env.NODE_ENV !== "production" && Ar(e), t ? (process.env.NODE_ENV !== "production" && i.directives[e] && N(`Directive "${e}" has already been registered in target app.`), i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (c) process.env.NODE_ENV !== "production" && N("App has already been mounted.\nIf you want to remount the same app, move your app creation logic into a factory function and create fresh app instances for each mount - e.g. `const createMyApp = () => createApp(App)`");
				else {
					process.env.NODE_ENV !== "production" && a.__vue_app__ && N("There is already an app instance mounted on the host container.\n If you want to mount another app on the same host container, you need to unmount the previous app by calling `app.unmount()` first.");
					let u = l._ceVNode || wo(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), process.env.NODE_ENV !== "production" && (i.reload = () => {
						let t = Do(u);
						t.el = null, e(t, a, s);
					}), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, process.env.NODE_ENV !== "production" && (l._instance = u.component, gr(l, ds)), rs(u.component);
				}
			},
			onUnmount(e) {
				process.env.NODE_ENV !== "production" && typeof e != "function" && N(`Expected function as first argument to app.onUnmount(), but got ${typeof e}`), o.push(e);
			},
			unmount() {
				c ? (Mn(o, l._instance, 16), e(null, l._container), process.env.NODE_ENV !== "production" && (l._instance = null, _r(l)), delete l._container.__vue_app__) : process.env.NODE_ENV !== "production" && N("Cannot unmount an app that is not mounted.");
			},
			provide(e, t) {
				return process.env.NODE_ENV !== "production" && e in i.provides && (u(i.provides, e) ? N(`App already provides property with key "${String(e)}". It will be overwritten with the new value.`) : N(`App already provides property with key "${String(e)}" inherited from its parent element. It will be overwritten with the new value.`)), i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Ji;
				Ji = l;
				try {
					return e();
				} finally {
					Ji = t;
				}
			}
		};
		return l;
	};
}
var Ji = null, Yi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${w(t)}Modifiers`] || e[`${T(t)}Modifiers`];
function Xi(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t;
	if (process.env.NODE_ENV !== "production") {
		let { emitsOptions: t, propsOptions: [i] } = e;
		if (t) {
			if (!(n in t)) i && ce(w(n)) in i || N(`Component emitted event "${n}" but it is neither declared in the emits option nor as an "${ce(w(n))}" prop.`);
			else {
				let e = t[n];
				h(e) && (e(...r) || N(`Invalid event arguments: event validation failed for event "${n}".`));
			}
		}
	}
	let a = r, o = n.startsWith("update:"), s = o && Yi(i, n.slice(7));
	if (s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(de))), process.env.NODE_ENV !== "production" && Er(e, n, a), process.env.NODE_ENV !== "production") {
		let t = n.toLowerCase();
		t !== n && i[ce(t)] && N(`Event "${t}" is emitted in component ${ss(e, e.type)} but the handler is registered for "${n}". Note that HTML attributes are case-insensitive and you cannot use v-on to listen to camelCase events when using in-DOM templates. You should probably use "${T(n)}" instead of "${n}".`);
	}
	let c, l = i[c = ce(n)] || i[c = ce(w(n))];
	!l && o && (l = i[c = ce(T(n))]), l && Mn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, Mn(u, e, 6, a);
	}
}
var Zi = /* @__PURE__ */ new WeakMap();
function Qi(e, t, n = !1) {
	let r = n ? Zi : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = Qi(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function $i(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, T(t)) || u(e, t));
}
var ea = !1;
function ta() {
	ea = !0;
}
function na(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [s], slots: c, attrs: l, emit: u, render: d, renderCache: f, props: p, data: m, setupState: h, ctx: g, inheritAttrs: _ } = e, v = Or(e), y, b;
	process.env.NODE_ENV !== "production" && (ea = !1);
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = process.env.NODE_ENV !== "production" && h.__isScriptSetup ? new Proxy(e, { get(e, t, n) {
				return N(`Property '${String(t)}' was accessed via 'this'. Avoid using 'this' in templates.`), Reflect.get(e, t, n);
			} }) : e;
			y = Ao(d.call(t, e, f, process.env.NODE_ENV === "production" ? p : /* @__PURE__ */ Qt(p), h, m, g)), b = l;
		} else {
			let e = t;
			process.env.NODE_ENV !== "production" && l === p && ta(), y = Ao(e.length > 1 ? e(process.env.NODE_ENV === "production" ? p : /* @__PURE__ */ Qt(p), process.env.NODE_ENV === "production" ? {
				attrs: l,
				slots: c,
				emit: u
			} : {
				get attrs() {
					return ta(), /* @__PURE__ */ Qt(l);
				},
				slots: c,
				emit: u
			}) : e(process.env.NODE_ENV === "production" ? p : /* @__PURE__ */ Qt(p), null)), b = t.props ? l : aa(l);
		}
	} catch (t) {
		lo.length = 0, Nn(t, e, 1), y = wo(so);
	}
	let x = y, ee;
	if (process.env.NODE_ENV !== "production" && y.patchFlag > 0 && y.patchFlag & 2048 && ([x, ee] = ra(y)), b && _ !== !1) {
		let e = Object.keys(b), { shapeFlag: t } = x;
		if (e.length) {
			if (t & 7) s && e.some(o) && (b = oa(b, s)), x = Do(x, b, !1, !0);
			else if (process.env.NODE_ENV !== "production" && !ea && x.type !== so) {
				let e = Object.keys(l), t = [], n = [];
				for (let r = 0, i = e.length; r < i; r++) {
					let i = e[r];
					a(i) ? o(i) || t.push(i[2].toLowerCase() + i.slice(3)) : n.push(i);
				}
				n.length && N(`Extraneous non-props attributes (${n.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.`), t.length && N(`Extraneous non-emits event listeners (${t.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text root nodes. If the listener is intended to be a component custom event listener only, declare it using the "emits" option.`);
			}
		}
	}
	if (n.dirs && (process.env.NODE_ENV !== "production" && !sa(x) && N("Runtime directive used on component with non-element root node. The directives will not function as intended."), x = Do(x, null, !1, !0), x.dirs = x.dirs ? x.dirs.concat(n.dirs) : n.dirs), n.transition) {
		let e = Vr(x.type) && Wr(x) || x;
		process.env.NODE_ENV !== "production" && !sa(e) && N("Component inside <Transition> renders non-element root node that cannot be animated."), Gr(e, n.transition);
	}
	return process.env.NODE_ENV !== "production" && ee ? ee(x) : y = x, Or(v), y;
}
var ra = (e) => {
	let t = e.children, n = e.dynamicChildren, r = ia(t, !1);
	if (!r) return [e, void 0];
	if (process.env.NODE_ENV !== "production" && r.patchFlag > 0 && r.patchFlag & 2048) return ra(r);
	let i = t.indexOf(r), a = n ? n.indexOf(r) : -1;
	return [Ao(r), (r) => {
		t[i] = r, n && (a > -1 ? n[a] = r : r.patchFlag > 0 && (e.dynamicChildren = [...n, r]));
	}];
};
function ia(e, t = !0) {
	let n;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (_o(i)) {
			if (i.type !== so || i.children === "v-if") {
				if (n) return;
				if (n = i, process.env.NODE_ENV !== "production" && t && n.patchFlag > 0 && n.patchFlag & 2048) return ia(n.children);
			}
		} else return;
	}
	return n;
}
var aa = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, oa = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
}, sa = (e) => e.shapeFlag & 7 || e.type === so;
function ca(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (process.env.NODE_ENV !== "production" && (i || s) && F || t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? la(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (ua(o, r, n) && !$i(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || la(r, o, l) : !!o;
	return !1;
}
function la(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || ua(t, e, a) && !$i(n, a)) return !0;
	}
	return !1;
}
function ua(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !Ne(r, i) : r !== i;
}
function da({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var fa = {}, pa = () => Object.create(fa), ma = (e) => Object.getPrototypeOf(e) === fa;
function ha(e, t, n, r = !1) {
	let i = {}, a = pa();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), va(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	process.env.NODE_ENV !== "production" && wa(t || {}, i, e), e.props = n ? r ? i : /* @__PURE__ */ Xt(i) : e.type.props ? i : a, e.attrs = a;
}
function ga(e) {
	for (; e;) {
		if (e.type.__hmrId) return !0;
		e = e.parent;
	}
}
function _a(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ j(i), [c] = e.propsOptions, l = !1;
	if (!(process.env.NODE_ENV !== "production" && ga(e)) && (r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if ($i(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = w(o);
						i[t] = ya(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		va(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = T(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = ya(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && dt(e.attrs, "set", ""), process.env.NODE_ENV !== "production" && wa(t || {}, i, e);
}
function va(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (te(t)) continue;
		let l = n[t], d;
		a && u(a, d = w(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : $i(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ j(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = ya(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function ya(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Ho(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === T(n)) && (r = !0));
	}
	return r;
}
var ba = /* @__PURE__ */ new WeakMap();
function xa(e, r, i = !1) {
	let a = i ? ba : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = xa(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		process.env.NODE_ENV !== "production" && !g(c[e]) && N("props must be strings when using array syntax.", c[e]);
		let n = w(c[e]);
		Sa(n) && (l[n] = t);
	}
	else if (c) {
		process.env.NODE_ENV !== "production" && !v(c) && N("invalid props options", c);
		for (let e in c) {
			let t = w(e);
			if (Sa(t)) {
				let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
				if (d(i)) for (let e = 0; e < i.length; ++e) {
					let t = i[e], n = h(t) && t.name;
					if (n === "Boolean") {
						a = !0;
						break;
					}
					n === "String" && (o = !1);
				}
				else a = h(i) && i.name === "Boolean";
				r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
			}
		}
	}
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function Sa(e) {
	return e[0] !== "$" && !te(e) || (process.env.NODE_ENV !== "production" && N(`Invalid prop name: "${e}" is a reserved property.`), !1);
}
function Ca(e) {
	return e === null ? "null" : typeof e == "function" ? e.name || "" : typeof e == "object" && e.constructor && e.constructor.name || "";
}
function wa(e, t, n) {
	let r = /* @__PURE__ */ j(t), i = n.propsOptions[0], a = Object.keys(e).map((e) => w(e));
	for (let e in i) {
		let t = i[e];
		t != null && Ta(e, r[e], t, process.env.NODE_ENV === "production" ? r : /* @__PURE__ */ Qt(r), !a.includes(e));
	}
}
function Ta(e, t, n, r, i) {
	let { type: a, required: o, validator: s, skipCheck: c } = n;
	if (o && i) N("Missing required prop: \"" + e + "\"");
	else if (t != null || o) {
		if (a != null && a !== !0 && !c) {
			let n = !1, r = d(a) ? a : [a], i = [];
			for (let e = 0; e < r.length && !n; e++) {
				let { valid: a, expectedType: o } = Da(t, r[e]);
				i.push(o || ""), n = a;
			}
			if (!n) {
				N(Oa(e, t, i));
				return;
			}
		}
		s && !s(t, r) && N("Invalid prop: custom validator check failed for prop \"" + e + "\".");
	}
}
var Ea = /* @__PURE__ */ e("String,Number,Boolean,Function,Symbol,BigInt");
function Da(e, t) {
	let n, r = Ca(t);
	if (r === "null") n = e === null;
	else if (Ea(r)) {
		let i = typeof e;
		n = i === r.toLowerCase(), !n && i === "object" && (n = e instanceof t);
	} else n = r === "Object" ? v(e) : r === "Array" ? d(e) : e instanceof t;
	return {
		valid: n,
		expectedType: r
	};
}
function Oa(e, t, n) {
	if (n.length === 0) return `Prop type [] for prop "${e}" won't match anything. Did you mean to use type Array instead?`;
	let r = `Invalid prop: type check failed for prop "${e}". Expected ${n.map(se).join(" | ")}`, i = n[0], a = ee(t), o = ka(t, i), s = ka(t, a);
	return n.length === 1 && Aa(i) && ja(i, a) && (r += ` with value ${o}`), r += `, got ${a} `, Aa(a) && (r += `with value ${s}.`), r;
}
function ka(e, t) {
	return _(e) ? e.toString() : t === "String" ? `"${e}"` : t === "Number" ? `${Number(e)}` : `${e}`;
}
function Aa(e) {
	return [
		"string",
		"number",
		"boolean"
	].some((t) => e.toLowerCase() === t);
}
function ja(...e) {
	return e.every((e) => {
		let t = e.toLowerCase();
		return t !== "boolean" && t !== "symbol";
	});
}
var Ma = (e) => e === "_" || e === "_ctx" || e === "$stable", Na = (e) => d(e) ? e.map(Ao) : [Ao(e)], Pa = (e, t, n) => {
	if (t._n) return t;
	let r = kr((...r) => (process.env.NODE_ENV !== "production" && B && !(n === null && I) && !(n && n.root !== B.root) && N(`Slot "${e}" invoked outside of the render function: this will not track dependencies used in the slot. Invoke the slot function inside the render function instead.`), Na(t(...r))), n);
	return r._c = !1, r;
}, Fa = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Ma(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = Pa(n, i, r);
		else if (i != null) {
			process.env.NODE_ENV !== "production" && N(`Non-function value encountered for slot "${n}". Prefer function slots for better performance.`);
			let e = Na(i);
			t[n] = () => e;
		}
	}
}, Ia = (e, t) => {
	process.env.NODE_ENV !== "production" && !ti(e.vnode) && N("Non-function value encountered for default slot. Prefer function slots for better performance.");
	let n = Na(t);
	e.slots.default = () => n;
}, La = (e, t, n) => {
	for (let r in t) (n || !Ma(r)) && (e[r] = t[r]);
}, Ra = (e, t, n) => {
	let r = e.slots = pa();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (La(r, t, n), n && E(r, "_", e, !0)) : Fa(t, r);
	} else t && Ia(e, t);
}, za = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let t = n._;
		t ? process.env.NODE_ENV !== "production" && F ? (La(a, n, r), dt(e, "set", "$slots")) : r && t === 1 ? o = !1 : La(a, n, r) : (o = !n.$stable, Fa(n, a)), s = n;
	} else n && (Ia(e, n), s = { default: 1 });
	if (o) for (let e in a) !Ma(e) && s[e] == null && delete a[e];
}, Ba, Va;
function Ha(e, t) {
	e.appContext.config.performance && Wa() && Va.mark(`vue-${t}-${e.uid}`), process.env.NODE_ENV !== "production" && Cr(e, t, Wa() ? Va.now() : Date.now());
}
function Ua(e, t) {
	if (e.appContext.config.performance && Wa()) {
		let n = `vue-${t}-${e.uid}`, r = n + ":end", i = `<${ss(e, e.type)}> ${t}`;
		Va.mark(r), Va.measure(i, n, r), Va.clearMeasures(i), Va.clearMarks(n), Va.clearMarks(r);
	}
	process.env.NODE_ENV !== "production" && wr(e, t, Wa() ? Va.now() : Date.now());
}
function Wa() {
	return Ba === void 0 && (typeof window < "u" && window.performance ? (Ba = !0, Va = window.performance) : Ba = !1), Ba;
}
function Ga() {
	let e = [];
	if (process.env.NODE_ENV !== "production" && e.length) {
		let t = e.length > 1;
		console.warn(`Feature flag${t ? "s" : ""} ${e.join(", ")} ${t ? "are" : "is"} not explicitly defined. You are running the esm-bundler build of Vue, which expects these compile-time feature flags to be globally injected via the bundler config in order to get better tree-shaking in the production bundle.

For more details, see https://link.vuejs.org/feature-flags.`);
	}
}
var R = io;
function Ka(e) {
	return qa(e);
}
function qa(e, i) {
	Ga();
	let a = me();
	a.__VUE__ = !0, process.env.NODE_ENV !== "production" && hr(a.__VUE_DEVTOOLS_GLOBAL_HOOK__, a);
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = process.env.NODE_ENV !== "production" && F ? !1 : !!t.dynamicChildren) => {
		if (e === t) return;
		e && !vo(e, t) && (i = we(e), ye(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case oo:
				y(e, t, r, i);
				break;
			case so:
				b(e, t, r, i);
				break;
			case co:
				e == null ? x(t, r, i, s) : process.env.NODE_ENV !== "production" && ee(e, t, r, s);
				break;
			case ao:
				se(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? ne(e, t, r, i, a, o, s, c, l) : f & 6 ? ce(e, t, r, i, a, o, s, c, l) : f & 64 || f & 128 ? u.process(e, t, r, i, a, o, s, c, l, Ee) : process.env.NODE_ENV !== "production" && N("Invalid VNode type:", u, `(${typeof u})`);
		}
		d != null && a ? Qr(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && Qr(e.ref, null, o, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, ee = (e, t, n, r) => {
		if (t.children !== e.children) {
			let i = h(e.anchor);
			C(e), [t.el, t.anchor] = _(t.children, n, i, r);
		} else t.el = e.el, t.anchor = e.anchor;
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ne = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) re(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), w(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, re = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && ae(e.children, d, null, r, i, Ja(e, a), s, u), _ && jr(e, null, r, "created"), ie(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !te(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && Po(f, r, e);
		}
		process.env.NODE_ENV !== "production" && (E(d, "__vnode", e, !0), E(d, "__vueParentComponent", r, !0)), _ && jr(e, null, r, "beforeMount");
		let v = Xa(i, g);
		if (v ? g.beforeEnter(d) : g && !g.persisted && (d[ro] = !0), o(d, t, n), (f = m && m.onVnodeMounted) || v || _) {
			let t = process.env.NODE_ENV !== "production" && F;
			R(() => {
				let n;
				process.env.NODE_ENV !== "production" && (n = er(t));
				try {
					f && Po(f, r, e), v && g.enter(d), _ && jr(e, null, r, "mounted");
				} finally {
					process.env.NODE_ENV !== "production" && er(n);
				}
			}, i);
		}
	}, ie = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (process.env.NODE_ENV !== "production" && n.patchFlag > 0 && n.patchFlag & 2048 && (n = ia(n.children) || n), t === n || no(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				ie(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ae = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? jo(e[l]) : Ao(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, w = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el;
		process.env.NODE_ENV !== "production" && (l.__vnode = n);
		let { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && Ya(r, !1), (g = h.onVnodeBeforeUpdate) && Po(g, r, n, e), f && jr(n, e, r, "beforeUpdate"), r && Ya(r, !0), (process.env.NODE_ENV !== "production" && F || d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length)) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? (oe(e.dynamicChildren, d, l, r, i, Ja(n, a), o), process.env.NODE_ENV !== "production" && Za(e, n)) : s || he(e, n, l, null, r, i, Ja(n, a), o, !1), u > 0) {
			if (u & 16) T(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && T(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && R(() => {
			g && Po(g, r, n, e), f && jr(n, e, r, "updated");
		}, i);
	}, oe = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || to(c), d = u && (c.type === ao || !vo(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, T = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !te(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (te(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, se = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		process.env.NODE_ENV !== "production" && (F || p & 2048) && (p = 0, l = !1, m = null), h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), ae(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (oe(e.dynamicChildren, m, n, i, a, s, c), process.env.NODE_ENV === "production" ? (t.key != null || i && t === i.subTree) && Za(e, t, !0) : Za(e, t)) : he(e, t, n, f, i, a, s, c, l);
	}, ce = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : le(t, n, r, i, a, o, c) : de(e, t, c);
	}, le = (e, t, n, r, i, a, o) => {
		let s = e.component = Ro(e, r, i);
		if (process.env.NODE_ENV !== "production" && s.type.__hmrId && rr(s), process.env.NODE_ENV !== "production" && (Sn(e), Ha(s, "mount")), ti(e) && (s.ctx.renderer = Ee), process.env.NODE_ENV !== "production" && Ha(s, "init"), Jo(s, !1, o), process.env.NODE_ENV !== "production" && Ua(s, "init"), process.env.NODE_ENV !== "production" && F && (e.el = null), s.asyncDep) {
			if (i && i.registerDep(s, fe, o, a), !e.el) {
				let r = s.subTree = wo(so);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else fe(s, e, t, n, i, a, o);
		process.env.NODE_ENV !== "production" && (Cn(), Ua(s, "mount"));
	}, de = (e, t, n) => {
		let r = t.component = e.component;
		if (ca(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				process.env.NODE_ENV !== "production" && Sn(t), t.el = e.el, t.placeholder = e.placeholder, pe(r, t, n), process.env.NODE_ENV !== "production" && Cn();
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, fe = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = $a(e);
					if (n) {
						t && (t.el = c.el, pe(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? R(t, i) : l());
							};
							t.flags = 48, R(t, i);
						});
						return;
					}
				}
				let u = t, d;
				process.env.NODE_ENV !== "production" && Sn(t || e.vnode), Ya(e, !1), t ? (t.el = c.el, pe(e, t, o)) : t = c, n && ue(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Po(d, s, t, c), Ya(e, !0), process.env.NODE_ENV !== "production" && Ha(e, "render");
				let f = na(e);
				process.env.NODE_ENV !== "production" && Ua(e, "render");
				let p = e.subTree;
				e.subTree = f, process.env.NODE_ENV !== "production" && Ha(e, "patch"), v(p, f, m(p.el || to(p)), we(p), e, i, a), process.env.NODE_ENV !== "production" && Ua(e, "patch"), t.el = f.el, u === null && da(e, f.el), r && R(r, i), (d = t.props && t.props.onVnodeUpdated) && R(() => Po(d, s, t, c), i), process.env.NODE_ENV !== "production" && yr(e), process.env.NODE_ENV !== "production" && Cn();
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = ei(t);
				if (Ya(e, !1), l && ue(l), !m && (o = c && c.onVnodeBeforeMount) && Po(o, d, t), Ya(e, !0), s && Oe) {
					let t = () => {
						process.env.NODE_ENV !== "production" && Ha(e, "render"), e.subTree = na(e), process.env.NODE_ENV !== "production" && Ua(e, "render"), process.env.NODE_ENV !== "production" && Ha(e, "hydrate"), Oe(s, e.subTree, e, i, null), process.env.NODE_ENV !== "production" && Ua(e, "hydrate");
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0), process.env.NODE_ENV !== "production" && Ha(e, "render");
					let o = e.subTree = na(e);
					process.env.NODE_ENV !== "production" && Ua(e, "render"), process.env.NODE_ENV !== "production" && Ha(e, "patch"), v(null, o, n, r, e, i, a), process.env.NODE_ENV !== "production" && Ua(e, "patch"), t.el = o.el;
				}
				if (u && R(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					R(() => Po(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && ei(d.vnode) && d.vnode.shapeFlag & 256) && e.a && R(e.a, i), e.isMounted = !0, process.env.NODE_ENV !== "production" && vr(e), t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new ze(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Wn(u), Ya(e, !0), process.env.NODE_ENV !== "production" && (c.onTrack = e.rtc ? (t) => ue(e.rtc, t) : void 0, c.onTrigger = e.rtg ? (t) => ue(e.rtg, t) : void 0), l();
	}, pe = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, _a(e, t.props, r, n), za(e, t.children, n), et(), qn(e), tt();
	}, he = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				_e(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				ge(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && Ce(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? _e(l, d, n, r, i, a, o, s, c) : Ce(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && ae(d, n, r, i, a, o, s, c));
	}, ge = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? jo(t[p]) : Ao(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? Ce(e, a, o, !0, !1, f) : ae(t, r, i, a, o, s, c, l, f);
	}, _e = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? jo(t[u]) : Ao(t[u]);
			if (vo(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? jo(t[p]) : Ao(t[p]);
			if (vo(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? jo(t[u]) : Ao(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) ye(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? jo(t[u]) : Ao(t[u]);
				e.key != null && (process.env.NODE_ENV !== "production" && g.has(e.key) && N("Duplicate keys found during update:", JSON.stringify(e.key), "Make sure keys are unique."), g.set(e.key, u));
			}
			let _, y = 0, b = p - h + 1, x = !1, ee = 0, S = Array(b);
			for (u = 0; u < b; u++) S[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					ye(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (S[_ - h] === 0 && vo(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? ye(n, a, o, !0) : (S[i - h] = u + 1, i >= ee ? ee = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let C = x ? Qa(S) : n;
			for (_ = C.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || to(f) : i;
				S[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== C[_] ? ve(n, r, p, 2) : _--);
			}
		}
	}, ve = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ve(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, Ee);
		else if (c === ao) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) ve(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === co) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[Hr] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), R(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[Hr];
					a._isLeaving && a[Hr](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, ye = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (et(), Qr(s, null, n, e, !0), tt()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !ei(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Po(_, t, e), u & 6) Se(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && jr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, Ee, r) : l && !l.hasOnce && (a !== ao || d > 0 && d & 64) ? Ce(l, t, n, !1, !0) : (a === ao && d & 384 || !i && u & 16) && Ce(c, t, n), r && be(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && R(() => {
			_ && Po(_, t, e), h && jr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, be = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === ao;
		if (a && !i) {
			xe(n, r);
			return;
		}
		if (t === co) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? Kr(e) : e, c = () => {
			a ? m(n) && xe(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, xe = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, Se = (e, t, n) => {
		process.env.NODE_ENV !== "production" && e.type.__hmrId && ir(e);
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		eo(c), eo(l), r && ue(r), i.stop(), a ? (a.flags |= 8, ye(o, e, t, n)) : o && (o.transition = e.vnode.transition, ye(o, e, t, n)), s && R(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, R(u, t), process.env.NODE_ENV !== "production" && xr(e);
	}, Ce = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) ye(e[o], t, n, r, i);
	}, we = (e) => {
		if (e.shapeFlag & 6) return we(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Br];
		return n ? h(n) : t;
	}, Te = (e, t, n) => {
		Xn(() => {
			e == null ? t._vnode && ye(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : Lo());
	}, Ee = {
		p: v,
		um: ye,
		m: ve,
		r: be,
		mt: le,
		mc: ae,
		pc: he,
		pbc: oe,
		n: we,
		o: e
	}, De, Oe;
	return i && ([De, Oe] = i(Ee)), {
		render: Te,
		hydrate: De,
		createApp: qi(Te, De)
	};
}
function Ja({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ya({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Xa(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Za(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = jo(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Za(t, a)), a.type === oo && (a.patchFlag === -1 && (a = i[e] = jo(a)), a.el = t.el), a.type === so && !a.el && (a.el = t.el), process.env.NODE_ENV !== "production" && a.el && (a.el.__vnode = a);
	}
}
function Qa(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function $a(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : $a(t);
}
function eo(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function to(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return to(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? to(n.activeBranch) : null;
}
var no = (e) => e.__isSuspense, ro = /* @__PURE__ */ Symbol("_deferredEnter");
function io(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : Kn(e);
}
var ao = /* @__PURE__ */ Symbol.for("v-fgt"), oo = /* @__PURE__ */ Symbol.for("v-txt"), so = /* @__PURE__ */ Symbol.for("v-cmt"), co = /* @__PURE__ */ Symbol.for("v-stc"), lo = [], z = null;
function uo(e = !1) {
	lo.push(z = e ? null : []);
}
function fo() {
	lo.pop(), z = lo[lo.length - 1] || null;
}
var po = 1;
function mo(e, t = !1) {
	po += e, e < 0 && z && t && (z.hasOnce = !0);
}
function ho(e) {
	return e.dynamicChildren = po > 0 ? z || n : null, fo(), po > 0 && z && z.push(e), e;
}
function go(e, t, n, r, i, a) {
	return ho(So(e, t, n, r, i, a, !0));
}
function _o(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function vo(e, t) {
	if (process.env.NODE_ENV !== "production" && t.shapeFlag & 6 && e.component) {
		let n = tr.get(t.type);
		if (n && n.has(e.component)) return e.shapeFlag &= -257, t.shapeFlag &= -513, !1;
	}
	return e.type === t.type && e.key === t.key;
}
var yo = (...e) => To(...e), bo = ({ key: e }) => e ?? null, xo = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ M(e) || h(e) ? {
	i: I,
	r: e,
	k: t,
	f: !!n
} : e);
function So(e, t = null, n = null, r = 0, i = null, a = e === ao ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && bo(t),
		ref: t && xo(t),
		scopeId: Dr,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: I
	};
	if (s ? (Mo(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), process.env.NODE_ENV !== "production" && c.key !== c.key && N("VNode created with invalid key (NaN). VNode type:", c.type), process.env.NODE_ENV !== "production" && t && c.shapeFlag & 1) {
		let e = t.innerHTML == null ? t.textContent == null ? null : "textContent" : "innerHTML";
		e && Co(c.children) && N(`The \`${e}\` prop on <${c.type}> will override its children. Remove either the \`${e}\` prop or the children.`);
	}
	return po > 0 && !o && z && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && z.push(c), c;
}
function Co(e) {
	return g(e) ? e !== "" : d(e) ? e.length > 0 : !1;
}
var wo = process.env.NODE_ENV === "production" ? To : yo;
function To(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== vi || (process.env.NODE_ENV !== "production" && !e && N(`Invalid vnode type when creating vnode: ${e}.`), e = so), _o(e)) {
		let r = Do(e, t, !0);
		return n && Mo(r, n), po > 0 && !a && z && (r.shapeFlag & 6 ? z[z.indexOf(e)] = r : z.push(r)), r.patchFlag = -2, r;
	}
	if (cs(e) && (e = e.__vccOpts), t) {
		t = Eo(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = be(e)), v(n) && (/* @__PURE__ */ nn(n) && !d(n) && (n = s({}, n)), t.style = he(n));
	}
	let o = g(e) ? 1 : no(e) ? 128 : Vr(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return process.env.NODE_ENV !== "production" && o & 4 && /* @__PURE__ */ nn(e) && (e = /* @__PURE__ */ j(e), N("Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`.", "\nComponent that was made reactive: ", e)), So(e, t, n, r, i, o, a, !0);
}
function Eo(e) {
	return e ? /* @__PURE__ */ nn(e) ? s({}, e) : ma(e) ? s({}, e[$o] || e) : e : null;
}
function Do(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? No(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && bo(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(xo(t)) : [a, xo(t)] : xo(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: process.env.NODE_ENV !== "production" && o === -1 && d(s) ? s.map(Oo) : s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== ao ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && Do(e.ssContent),
		ssFallback: e.ssFallback && Do(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && Gr(u, c.clone(u)), u;
}
function Oo(e) {
	let t = Do(e);
	return d(e.children) && (t.children = e.children.map(Oo)), t;
}
function ko(e = " ", t = 0) {
	return wo(oo, null, e, t);
}
function Ao(e) {
	return e == null || typeof e == "boolean" ? wo(so) : d(e) ? wo(ao, null, e.slice()) : _o(e) ? jo(e) : wo(oo, null, String(e));
}
function jo(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Do(e);
}
function Mo(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Mo(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !ma(t) ? t._ctx = I : r === 3 && I && (I.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			Mo(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: I
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [ko(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function No(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = be([t.class, r.class]));
		else if (e === "style") t.style = he([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Po(e, t, n, r = null) {
	Mn(e, t, 7, [n, r]);
}
var Fo = /* @__PURE__ */ Gi(), Io = 0;
function Lo() {
	return Io;
}
function Ro(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || Fo, o = {
		uid: Io++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Ie(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: xa(i, a),
		emitsOptions: Qi(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = process.env.NODE_ENV === "production" ? { _: o } : Ei(o), o.root = n ? n.root : o, o.emit = Xi.bind(null, o), e.ce && e.ce(o), o;
}
var B = null, zo = () => B || I, Bo, Vo;
{
	let e = me(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Bo = t("__VUE_INSTANCE_SETTERS__", (e) => B = e), Vo = t("__VUE_SSR_SETTERS__", (e) => qo = e);
}
var Ho = (e) => {
	let t = B;
	return Bo(e), e.scope.on(), () => {
		e.scope.off(), Bo(t);
	};
}, Uo = () => {
	B && B.scope.off(), Bo(null);
}, Wo = /* @__PURE__ */ e("slot,component");
function Go(e, { isNativeTag: t }) {
	(Wo(e) || t(e)) && N("Do not use built-in or reserved HTML elements as component id: " + e);
}
function Ko(e) {
	return e.vnode.shapeFlag & 4;
}
var qo = !1;
function Jo(e, t = !1, n = !1) {
	t && Vo(t);
	let { props: r, children: i } = e.vnode, a = Ko(e);
	ha(e, r, a, t), Ra(e, i, n || t);
	let o = a ? Yo(e, t) : void 0;
	return t && Vo(!1), o;
}
function Yo(e, t) {
	let n = e.type;
	if (process.env.NODE_ENV !== "production") {
		if (n.name && Go(n.name, e.appContext.config), n.components) {
			let t = Object.keys(n.components);
			for (let n = 0; n < t.length; n++) Go(t[n], e.appContext.config);
		}
		if (n.directives) {
			let e = Object.keys(n.directives);
			for (let t = 0; t < e.length; t++) Ar(e[t]);
		}
		n.compilerOptions && Zo() && N("\"compilerOptions\" is only supported when using a build of Vue that includes the runtime compiler. Since you are using a runtime-only build, the options should be passed via your build tool config instead.");
	}
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Ti), process.env.NODE_ENV !== "production" && Di(e);
	let { setup: r } = n;
	if (r) {
		et();
		let i = e.setupContext = r.length > 1 ? ns(e) : null, a = Ho(e), o = jn(r, e, 0, [process.env.NODE_ENV === "production" ? e.props : /* @__PURE__ */ Qt(e.props), i]), s = y(o);
		if (tt(), a(), (s || e.sp) && !ei(e) && Jr(e), s) {
			if (o.then(Uo, Uo), t) return o.then((n) => {
				Vo(!0);
				try {
					Xo(e, n, t);
				} finally {
					Vo(!1);
				}
			}).catch((t) => {
				Nn(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = o, process.env.NODE_ENV !== "production" && !e.suspense && N(`Component <${ss(e, n)}>: setup function returned a promise, but no <Suspense> boundary was found in the parent component tree. A component with async setup() must be nested in a <Suspense> in order to be rendered.`);
		} else Xo(e, o, t);
	} else Qo(e, t);
}
function Xo(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) ? (process.env.NODE_ENV !== "production" && _o(t) && N("setup() should not return VNodes directly - return a render function instead."), process.env.NODE_ENV !== "production" && (e.devtoolsRawSetupState = t), e.setupState = fn(t), process.env.NODE_ENV !== "production" && Oi(e)) : process.env.NODE_ENV !== "production" && t !== void 0 && N(`setup() should return an object. Received: ${t === null ? "null" : typeof t}`), Qo(e, n);
}
var Zo = () => !0;
function Qo(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = Ho(e);
		et();
		try {
			Mi(e);
		} finally {
			tt(), t();
		}
	}
	process.env.NODE_ENV !== "production" && !i.render && e.render === r && !t && (i.template ? N("Component provided template option but runtime compilation is not supported in this build of Vue. Configure your bundler to alias \"vue\" to \"vue/dist/vue.esm-bundler.js\".") : N("Component is missing template or render function: ", i));
}
var $o = /* @__PURE__ */ Symbol(), es = process.env.NODE_ENV === "production" ? { get(e, t) {
	return k(e, "get", ""), t === $o ? e : e[t];
} } : {
	get(e, t) {
		return ta(), k(e, "get", ""), t === $o ? e : e[t];
	},
	set() {
		return N("setupContext.attrs is readonly."), !1;
	},
	deleteProperty() {
		return N("setupContext.attrs is readonly."), !1;
	}
};
function ts(e) {
	return new Proxy(e.slots, { get(t, n) {
		return k(e, "get", "$slots"), t[n];
	} });
}
function ns(e) {
	let t = (t) => {
		if (process.env.NODE_ENV !== "production" && (e.exposed && N("expose() should be called only once per setup()."), t != null)) {
			let e = typeof t;
			e === "object" && (d(t) ? e = "array" : /* @__PURE__ */ M(t) && (e = "ref")), e !== "object" && N(`expose() should be passed a plain object, received ${e}.`);
		}
		e.exposed = t || {};
	};
	if (process.env.NODE_ENV !== "production") {
		let n, r;
		return Object.freeze({
			get attrs() {
				return n ||= new Proxy(e.attrs, es);
			},
			get slots() {
				return r ||= ts(e);
			},
			get emit() {
				return (t, ...n) => e.emit(t, ...n);
			},
			expose: t
		});
	}
	return {
		attrs: new Proxy(e.attrs, es),
		slots: e.slots,
		emit: e.emit,
		expose: t
	};
}
function rs(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(fn(rn(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Si) return Si[n](e);
		},
		has(e, t) {
			return t in e || t in Si;
		}
	}) : e.proxy;
}
var is = /(?:^|[-_])\w/g, as = (e) => e.replace(is, (e) => e.toUpperCase()).replace(/[-_]/g, "");
function os(e, t = !0) {
	return h(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function ss(e, t, n = !1) {
	let r = os(t);
	if (!r && t.__file) {
		let e = t.__file.match(/([^/\\]+)\.\w+$/);
		e && (r = e[1]);
	}
	if (!r && e) {
		let n = (e) => {
			for (let n in e) if (e[n] === t) return n;
		};
		r = n(e.components) || e.parent && n(e.parent.type.components) || n(e.appContext.components);
	}
	return r ? as(r) : n ? "App" : "Anonymous";
}
function cs(e) {
	return h(e) && "__vccOpts" in e;
}
var ls = (e, t) => {
	let n = /* @__PURE__ */ mn(e, t, qo);
	if (process.env.NODE_ENV !== "production") {
		let e = zo();
		e && e.appContext.config.warnRecursiveComputed && (n._warnRecursive = !0);
	}
	return n;
};
function us() {
	if (process.env.NODE_ENV === "production" || typeof window > "u") return;
	let e = { style: "color:#3ba776" }, n = { style: "color:#1677ff" }, r = { style: "color:#f5222d" }, i = { style: "color:#eb2f96" }, a = {
		__vue_custom_formatter: !0,
		header(t) {
			if (!v(t)) return null;
			if (t.__isVue) return [
				"div",
				e,
				"VueInstance"
			];
			if (/* @__PURE__ */ M(t)) {
				et();
				let n = t.value;
				return tt(), [
					"div",
					{},
					[
						"span",
						e,
						p(t)
					],
					"<",
					l(n),
					">"
				];
			}
			return /* @__PURE__ */ en(t) ? [
				"div",
				{},
				[
					"span",
					e,
					/* @__PURE__ */ A(t) ? "ShallowReactive" : "Reactive"
				],
				"<",
				l(t),
				`>${/* @__PURE__ */ tn(t) ? " (readonly)" : ""}`
			] : /* @__PURE__ */ tn(t) ? [
				"div",
				{},
				[
					"span",
					e,
					/* @__PURE__ */ A(t) ? "ShallowReadonly" : "Readonly"
				],
				"<",
				l(t),
				">"
			] : null;
		},
		hasBody(e) {
			return e && e.__isVue;
		},
		body(e) {
			if (e && e.__isVue) return [
				"div",
				{},
				...o(e.$)
			];
		}
	};
	function o(e) {
		let n = [];
		e.type.props && e.props && n.push(c("props", /* @__PURE__ */ j(e.props))), e.setupState !== t && n.push(c("setup", e.setupState)), e.data !== t && n.push(c("data", /* @__PURE__ */ j(e.data)));
		let r = u(e, "computed");
		r && n.push(c("computed", r));
		let a = u(e, "inject");
		return a && n.push(c("injected", a)), n.push([
			"div",
			{},
			[
				"span",
				{ style: i.style + ";opacity:0.66" },
				"$ (internal): "
			],
			["object", { object: e }]
		]), n;
	}
	function c(e, t) {
		return t = s({}, t), Object.keys(t).length ? [
			"div",
			{ style: "line-height:1.25em;margin-bottom:0.6em" },
			[
				"div",
				{ style: "color:#476582" },
				e
			],
			[
				"div",
				{ style: "padding-left:1.25em" },
				...Object.keys(t).map((e) => [
					"div",
					{},
					[
						"span",
						i,
						e + ": "
					],
					l(t[e], !1)
				])
			]
		] : ["span", {}];
	}
	function l(e, t = !0) {
		return typeof e == "number" ? [
			"span",
			n,
			e
		] : typeof e == "string" ? [
			"span",
			r,
			JSON.stringify(e)
		] : typeof e == "boolean" ? [
			"span",
			i,
			e
		] : v(e) ? ["object", { object: t ? /* @__PURE__ */ j(e) : e }] : [
			"span",
			r,
			String(e)
		];
	}
	function u(e, t) {
		let n = e.type;
		if (h(n)) return;
		let r = {};
		for (let i in e.ctx) f(n, i, t) && (r[i] = e.ctx[i]);
		return r;
	}
	function f(e, t, n) {
		let r = e[n];
		if (d(r) && r.includes(t) || v(r) && t in r || e.extends && f(e.extends, t, n) || e.mixins && e.mixins.some((e) => f(e, t, n))) return !0;
	}
	function p(e) {
		return /* @__PURE__ */ A(e) ? "ShallowRef" : e.effect ? "ComputedRef" : "Ref";
	}
	window.devtoolsFormatters ? window.devtoolsFormatters.push(a) : window.devtoolsFormatters = [a];
}
var ds = "3.5.46", fs = process.env.NODE_ENV === "production" ? r : N;
process.env.NODE_ENV, process.env.NODE_ENV;
// node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var ps = void 0, ms = typeof window < "u" && window.trustedTypes;
if (ms) try {
	ps = /* @__PURE__ */ ms.createPolicy("vue", { createHTML: (e) => e });
} catch (e) {
	process.env.NODE_ENV !== "production" && fs(`Error creating trusted types policy: ${e}`);
}
var hs = ps ? (e) => ps.createHTML(e) : (e) => e, gs = "http://www.w3.org/2000/svg", _s = "http://www.w3.org/1998/Math/MathML", vs = typeof document < "u" ? document : null, ys = vs && /* @__PURE__ */ vs.createElement("template"), bs = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? vs.createElementNS(gs, e) : t === "mathml" ? vs.createElementNS(_s, e) : n ? vs.createElement(e, { is: n }) : vs.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => vs.createTextNode(e),
	createComment: (e) => vs.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => vs.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			ys.innerHTML = hs(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = ys.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, xs = /* @__PURE__ */ Symbol("_vtc");
function Ss(e, t, n) {
	let r = e[xs];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Cs = /* @__PURE__ */ Symbol("_vod"), ws = /* @__PURE__ */ Symbol("_vsh"), Ts = /* @__PURE__ */ Symbol(process.env.NODE_ENV === "production" ? "" : "CSS_VAR_TEXT");
process.env.NODE_ENV;
var Es = /(?:^|;)\s*display\s*:/;
function Ds(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? As(r, t, "");
			}
			else for (let e in t) n[e] ?? As(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? As(r, i, "") : Ps(e, i, !g(t) && t ? t[i] : void 0, o) || As(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Ts];
			e && (n += ";" + e), r.cssText = n, a = Es.test(n);
		}
	} else t && e.removeAttribute("style");
	Cs in e && (i && t === n || (e[Cs] = a ? r.display : ""), e[ws] && (r.display = "none"));
}
var Os = /[^\\];\s*$/, ks = /\s*!important$/;
function As(e, t, n) {
	if (d(n)) n.forEach((n) => As(e, t, n));
	else if (n ??= "", process.env.NODE_ENV !== "production" && Os.test(n) && fs(`Unexpected semicolon at the end of '${t}' style value: '${n}'`), t.startsWith("--")) ks.test(n) ? e.setProperty(t, n.replace(ks, ""), "important") : e.setProperty(t, n);
	else {
		let r = Ns(e, t);
		ks.test(n) ? e.setProperty(T(r), n.replace(ks, ""), "important") : e[r] = n;
	}
}
var js = [
	"Webkit",
	"Moz",
	"ms"
], Ms = {};
function Ns(e, t) {
	let n = Ms[t];
	if (n) return n;
	let r = w(t);
	if (r !== "filter" && r in e) return Ms[t] = r;
	r = se(r);
	for (let n = 0; n < js.length; n++) {
		let i = js[n] + r;
		if (i in e) return Ms[t] = i;
	}
	return t;
}
function Ps(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var Fs = "http://www.w3.org/1999/xlink";
function Is(e, t, n, r, i, a = De(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Fs, t.slice(6, t.length)) : e.setAttributeNS(Fs, t, n) : n == null || a && !Oe(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function Ls(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? hs(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = Oe(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch (e) {
		process.env.NODE_ENV !== "production" && !o && fs(`Failed setting prop "${t}" on <${a.toLowerCase()}>: value ${n} is invalid.`, e);
	}
	o && e.removeAttribute(i || t);
}
function Rs(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function zs(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Bs = /* @__PURE__ */ Symbol("_vei");
function Vs(e, t, n, r, i = null) {
	let a = e[Bs] || (e[Bs] = {}), o = a[t];
	if (r && o) o.value = process.env.NODE_ENV === "production" ? r : Ys(r, t);
	else {
		let [n, s] = Ws(t);
		r ? Rs(e, n, a[t] = Js(process.env.NODE_ENV === "production" ? r : Ys(r, t), i), s) : o && (zs(e, n, o, s), a[t] = void 0);
	}
}
var Hs = /(Once|Passive|Capture)$/, Us = /^on:?(?:Once|Passive|Capture)$/;
function Ws(e) {
	let t, n;
	for (; (n = e.match(Hs)) && !Us.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : T(e.slice(2)), t];
}
var Gs = 0, Ks = /* @__PURE__ */ Promise.resolve(), qs = () => Gs ||= (Ks.then(() => Gs = 0), Date.now());
function Js(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && Mn(e, t, 5, a);
			}
		} else Mn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = qs(), n;
}
function Ys(e, t) {
	return h(e) || d(e) ? e : (fs(`Wrong type passed as event handler to ${t} - did you forget @ or : in front of your prop?
Expected function or array of functions, received type ${typeof e}.`), r);
}
var Xs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Zs = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? Ss(e, r, c) : t === "style" ? Ds(e, n, r) : a(t) ? o(t) || Vs(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Qs(e, t, r, c)) ? (Ls(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Is(e, t, r, c, s, t !== "value")) : e._isVueCE && ($s(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? Ls(e, w(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Is(e, t, r, c));
};
function Qs(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Xs(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Xs(t) && g(n) ? !1 : t in e;
}
function $s(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = w(t);
	return Array.isArray(n) ? n.some((e) => w(e) === r) : Object.keys(n).some((e) => w(e) === r);
}
var ec = {};
// @__NO_SIDE_EFFECTS__
function tc(e, t, n) {
	let r = /* @__PURE__ */ qr(e, t);
	S(r) && (r = s({}, r, t));
	class i extends rc {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var nc = typeof HTMLElement < "u" ? HTMLElement : class {}, rc = class e extends nc {
	constructor(e, t = {}, n = cc) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== cc ? this._root = this.shadowRoot : (process.env.NODE_ENV !== "production" && this.shadowRoot && fs("Custom element has pre-rendered declarative shadow root but is not defined as hydratable. Use `defineSSRCustomElement`."), e.shadowRoot === !1 ? this._root = this : (this.attachShadow(s({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot));
	}
	connectedCallback() {
		if (!this.isConnected) return;
		!this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
		let t = this;
		for (; t &&= t.assignedSlot || t.parentNode || t.host;) if (t instanceof e) {
			this._parent = t;
			break;
		}
		this._instance || (this._resolved ? this._mount(this._def) : t && t._pendingResolve ? this._pendingResolve = t._pendingResolve.then(() => {
			if (this._pendingResolve = void 0, this.isConnected) return this._resolveDef();
		}) : this._resolveDef());
	}
	_setParent(e = this._parent) {
		e && (this._instance.parent = e._instance, this._inheritParentContext(e));
	}
	_inheritParentContext(e = this._parent) {
		e && this._app && Object.setPrototypeOf(this._app._context.provides, e._instance.provides);
	}
	disconnectedCallback() {
		this._connected = !1, Hn(() => {
			this._connected || (this._ob &&= (this._ob.disconnect(), null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets &&= (this._teleportTargets.clear(), void 0));
		});
	}
	_processMutations(e) {
		for (let t of e) this._setAttr(t.attributeName);
	}
	_resolveDef() {
		if (this._pendingResolve) return this._pendingResolve;
		for (let e = 0; e < this.attributes.length; e++) this._setAttr(this.attributes[e].name);
		this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: !0 });
		let e = (e, t = !1) => {
			this._resolved = !0, this._pendingResolve = void 0;
			let { props: n, styles: r } = e, i;
			if (n && !d(n)) for (let e in n) {
				let t = n[e];
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = fe(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[w(e)] = !0);
			}
			this._numberProps = i, this._resolveProps(e), this.shadowRoot ? this._applyStyles(r) : process.env.NODE_ENV !== "production" && r && fs("Custom element style injection is not supported when using shadowRoot: false"), this._connected && this._mount(e);
		}, t = this._def.__asyncLoader;
		if (t) return this._pendingResolve = t().then((t) => {
			t.configureApp = this._def.configureApp, e(this._def = t, !0);
		}), this._pendingResolve;
		e(this._def);
	}
	_mount(e) {
		process.env.NODE_ENV !== "production" && !e.name && (e.name = "VueElement"), this._app = this._createApp(e), this._inheritParentContext(), e.configureApp && e.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
		let t = this._instance && this._instance.exposed;
		if (t) for (let e in t) u(this, e) ? process.env.NODE_ENV !== "production" && fs(`Exposed property "${e}" already exists on custom element.`) : Object.defineProperty(this, e, { get: () => un(t[e]) });
	}
	_resolveProps(e) {
		let { props: t } = e, n = d(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) e[0] !== "_" && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(w)) process.env.NODE_ENV !== "production" && e in Object.getPrototypeOf(this) && fs(`Custom element prop "${e}" conflicts with an existing property on the element and will overwrite it.`), Object.defineProperty(this, e, {
			get() {
				return this._getProp(e);
			},
			set(t) {
				this._setProp(e, t, !0, !this._patching);
			}
		});
	}
	_setAttr(e) {
		if (e.startsWith("data-v-")) return;
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : ec, r = w(e);
		t && this._numberProps && this._numberProps[r] && (n = fe(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === ec ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(T(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(T(e), t + "") : t || this.removeAttribute(T(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), sc(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = wo(this._def, s(e, this._props));
		return this._instance || (t.ce = (e) => {
			this._instance = e, e.ce = this, e.isCE = !0, process.env.NODE_ENV !== "production" && (e.ceReload = (e) => {
				this._styles && (this._styles.forEach((e) => this._root.removeChild(e)), this._styles.length = 0), this._styleAnchors.delete(this._def), this._applyStyles(e), this._instance = null, this._update();
			});
			let t = (e, t) => {
				this.dispatchEvent(new CustomEvent(e, S(t[0]) ? s({ detail: t }, t[0]) : { detail: t }));
			};
			e.emit = (e, ...n) => {
				t(e, n), T(e) !== e && t(T(e), n);
			}, this._setParent();
		}), t;
	}
	_applyStyles(e, t, n) {
		if (!e) return;
		if (t) {
			if (t === this._def || this._styleChildren.has(t)) return;
			this._styleChildren.add(t);
		}
		let r = this._nonce, i = this.shadowRoot, a = n ? this._getStyleAnchor(n) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(i), o = null;
		for (let s = e.length - 1; s >= 0; s--) {
			let c = document.createElement("style");
			if (r && c.setAttribute("nonce", r), c.textContent = e[s], i.insertBefore(c, o || a), o = c, s === 0 && (n || this._styleAnchors.set(this._def, c), t && this._styleAnchors.set(t, c)), process.env.NODE_ENV !== "production") {
				if (t) {
					if (t.__hmrId) {
						this._childStyles ||= /* @__PURE__ */ new Map();
						let e = this._childStyles.get(t.__hmrId);
						e || this._childStyles.set(t.__hmrId, e = []), e.push(c);
					}
				} else (this._styles ||= []).push(c);
			}
		}
	}
	_getStyleAnchor(e) {
		if (!e) return null;
		let t = this._styleAnchors.get(e);
		return t && t.parentNode === this.shadowRoot ? t : (t && this._styleAnchors.delete(e), null);
	}
	_getRootStyleInsertionAnchor(e) {
		for (let t = 0; t < e.childNodes.length; t++) {
			let n = e.childNodes[t];
			if (!(n instanceof HTMLStyleElement)) return n;
		}
		return null;
	}
	_parseSlots() {
		let e = this._slots = {}, t;
		for (; t = this.firstChild;) {
			let n = t.nodeType === 1 && t.getAttribute("slot") || "default";
			(e[n] || (e[n] = [])).push(t), this.removeChild(t);
		}
	}
	_renderSlots() {
		let e = this._getSlots(), t = this._instance.type.__scopeId;
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = r.getAttribute("name") || "default", a = this._slots[i], o = r.parentNode;
			if (a) for (let e of a) {
				if (t && e.nodeType === 1) {
					let n = t + "-s", r = document.createTreeWalker(e, 1);
					e.setAttribute(n, "");
					let i;
					for (; i = r.nextNode();) i.setAttribute(n, "");
				}
				o.insertBefore(e, r);
			}
			else for (; r.firstChild;) o.insertBefore(r.firstChild, r);
			o.removeChild(r);
		}
	}
	_getSlots() {
		let e = [this];
		this._teleportTargets && e.push(...this._teleportTargets);
		let t = /* @__PURE__ */ new Set();
		for (let n of e) {
			let e = n.querySelectorAll("slot");
			for (let n = 0; n < e.length; n++) t.add(e[n]);
		}
		return Array.from(t);
	}
	_injectChildStyle(e, t) {
		this._applyStyles(e.styles, e, t);
	}
	_beginPatch() {
		this._patching = !0, this._dirty = !1;
	}
	_endPatch() {
		this._patching = !1, this._dirty && this._instance && this._update();
	}
	_hasShadowRoot() {
		return this._def.shadowRoot !== !1;
	}
	_removeChildStyle(e) {
		if (process.env.NODE_ENV !== "production" && (this._styleChildren.delete(e), this._styleAnchors.delete(e), this._childStyles && e.__hmrId)) {
			let t = this._childStyles.get(e.__hmrId);
			t && (t.forEach((e) => this._root.removeChild(e)), t.length = 0);
		}
	}
}, ic = /* @__PURE__ */ s({ patchProp: Zs }, bs), ac;
function oc() {
	return ac ||= Ka(ic);
}
var sc = ((...e) => {
	oc().render(...e);
}), cc = ((...e) => {
	let t = oc().createApp(...e);
	process.env.NODE_ENV !== "production" && (uc(t), dc(t));
	let { mount: n } = t;
	return t.mount = (e) => {
		let r = fc(e);
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, lc(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function lc(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function uc(e) {
	Object.defineProperty(e.config, "isNativeTag", {
		value: (e) => we(e) || Te(e) || Ee(e),
		writable: !1
	});
}
function dc(e) {
	if (Zo()) {
		let t = e.config.isCustomElement;
		Object.defineProperty(e.config, "isCustomElement", {
			get() {
				return t;
			},
			set() {
				fs("The `isCustomElement` config option is deprecated. Use `compilerOptions.isCustomElement` instead.");
			}
		});
		let n = e.config.compilerOptions, r = "The `compilerOptions` config option is only respected when using a build of Vue.js that includes the runtime compiler (aka \"full build\"). Since you are using the runtime-only build, `compilerOptions` must be passed to `@vue/compiler-dom` in the build setup instead.\n- For vue-loader: pass it via vue-loader's `compilerOptions` loader option.\n- For vue-cli: see https://cli.vuejs.org/guide/webpack.html#modifying-options-of-a-loader\n- For vite: pass it via @vitejs/plugin-vue options. See https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue#example-for-passing-options-to-vuecompiler-sfc";
		Object.defineProperty(e.config, "compilerOptions", {
			get() {
				return fs(r), n;
			},
			set() {
				fs(r);
			}
		});
	}
}
function fc(e) {
	if (g(e)) {
		let t = document.querySelector(e);
		return process.env.NODE_ENV !== "production" && !t && fs(`Failed to mount app: mount target selector "${e}" returned null.`), t;
	}
	return process.env.NODE_ENV !== "production" && window.ShadowRoot && e instanceof window.ShadowRoot && e.mode === "closed" && fs("mounting on a ShadowRoot with `{mode: \"closed\"}` may lead to unpredictable bugs"), e;
}
// node_modules/vue/dist/vue.runtime.esm-bundler.js
function pc() {
	us();
}
process.env.NODE_ENV !== "production" && pc();
// src/assets/style.css?inline
var mc = "text{fill:#000;text-anchor:start;writing-mode:horizontal-tb;white-space:pre;direction:ltr;font-family:Arial,sans-serif;font-size:20px;font-weight:400}.street-name{text-anchor:middle;dominant-baseline:central;font-size:22.25px}.street-name-rtl,.count-text,.sum-text{direction:rtl}.count-text{font-size:28px}.sum-text{font-size:28px;font-weight:700}.metadata-text.bold{font-weight:700}.compass-text{fill:#666;text-anchor:middle}.compass-outline{fill:none;stroke:#666;stroke-width:2px}#legend_line_scale text{text-anchor:middle}.road-surface{fill:#ececec;stroke:none}.movement-arrow,.sum-line{fill:#000;stroke:none;width:2.45px;height:98px}.arm-number-circle{fill:none;stroke:#000;stroke-width:.6px}.outer-number{text-anchor:middle;dominant-baseline:central;fill:#faf6f6;font-size:60px;font-weight:250}.arm-number-text{text-anchor:middle;dominant-baseline:central}.qu-movement-arrow{fill:#fff;stroke:#000;stroke-width:3px}.cross-arrow-count{writing-mode:horizontal-tb;text-anchor:middle;dominant-baseline:auto;fill:#000;direction:ltr;font-family:Arial,sans-serif;font-size:28.2628px}", hc = class {
	emit;
	constructor(e) {
		this.emit = e;
	}
	handleClick(e) {
		this.emit(e);
	}
}, gc = class {
	svg;
	byId = /* @__PURE__ */ new Map();
	constructor(e) {
		this.svg = e;
		for (let t of e.querySelectorAll("[id]")) this.byId.set(t.id, t);
	}
	text(e, t) {
		let n = this.byId.get(e);
		n && (n.textContent = String(t ?? ""));
	}
	visible(e, t) {
		let n = this.byId.get(e);
		n && t !== void 0 && (t ? n.style.removeProperty("display") : n.style.display = "none");
	}
	rotate(e, t, n, r) {
		let i = this.byId.get(e);
		i && (t === void 0 ? i.removeAttribute("transform") : i.setAttribute("transform", `rotate(${t} ${n} ${r})`));
	}
	color(e, t) {
		let n = this.byId.get(e);
		n && (t === void 0 ? n.style.removeProperty("fill") : n.style.fill = t);
	}
	stroke(e, t) {
		let n = this.byId.get(e);
		n && (t === void 0 ? n.style.removeProperty("stroke") : n.style.stroke = t);
	}
	bold(e, t) {
		let n = this.byId.get(e);
		n && (t === void 0 ? n.style.removeProperty("font-weight") : n.style.fontWeight = t ? "bold" : "normal");
	}
}, _c = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg xmlns=\"http://www.w3.org/2000/svg\"\n     width=\"400mm\"\n     height=\"400mm\"\n     viewBox=\"0 0 1400 1400\">\n\n    <style>@import url(\"./style.css\");</style>\n    <g id=\"legend\">\n        <text id=\"legend_zeitraum\"\n              x=\"56\" y=\"1229.6622\"\n              class=\"metadata-text bold\">Tageswert</text>\n\n        <text id=\"legend_zaehlwert\"\n              x=\"56\" y=\"1255.6622\"\n              class=\"metadata-text\">hochgerechnet</text>\n\n        <text id=\"legend_verkehrsart_line0\"\n              x=\"56\" y=\"1307.6622\"\n              class=\"metadata-text bold\">FUSS</text>\n\n        <text id=\"legend_verkehrsart_line1\"\n              x=\"56\" y=\"1333.6622\"\n              class=\"metadata-text\">KFZ = Pkw + Lkw + Lz + Bus + Krad</text>\n\n        <text id=\"legend_verkehrsart_line2\"\n              x=\"56\" y=\"1359.6622\"\n              class=\"metadata-text\">SV = Lkw + Lz + Bus</text>\n        <text id=\"legend_verkehrsart_line3\"\n              x=\"56\" y=\"1385.6622\"\n              class=\"metadata-text\">GV = Lkw + Lz</text>\n\n        <text id=\"legend_zaehlstelle\"\n              x=\"1107.0699\" y=\"58.662277\"\n              class=\"metadata-text bold\">Zählstelle 99999</text>\n\n        <text id=\"legend_stadtbezirk\"\n              x=\"1107.0699\" y=\"84.662277\"\n              class=\"metadata-text\">Stadtbezirk 8</text>\n\n        <text id=\"legend_datum\"\n              x=\"1107.0699\" y=\"109.35678\"\n              class=\"metadata-text\">Zähldatum: 01.01.2026</text>\n\n        <g id=\"legend_compass\">\n            <path\n                    d=\"m 93.333333,93.333333 h 27.999997 l -14,-63 z\"\n                    class=\"compass-outline\" />\n\n            <text\n                    x=\"107.33477\"\n                    y=\"83.332977\"\n                    class=\"compass-text\">N</text>\n        </g>\n\n\n        <g id=\"legend_line_scale\">\n            <!-- Dreieck / Linienbreiten-Skala -->\n            <path id=\"legend_line_scale_path\"\n                  d=\"M 1190 1295\n           L 1316 1295\n           L 1316 1275\n           Z\"\n                  class=\"compass-outline\" />\n\n            <!-- Mittlere Markierung -->\n            <path\n                  d=\"M 1253 1295\n           L 1253 1285\"\n                  class=\"compass-outline\" />\n\n            <!-- Maximalwert -->\n            <text id=\"legend_line_scale_max\"\n                  x=\"1316\"\n                  y=\"1315\"\n                  class=\"metadata-text\"\n                  text-anchor=\"middle\">1000</text>\n\n            <!-- Halber Maximalwert -->\n            <text id=\"legend_line_scale_half\"\n                  x=\"1253\"\n                  y=\"1315\"\n                  class=\"metadata-text\"\n                  text-anchor=\"middle\">500</text>\n        </g>\n\n    </g>\n</svg>\n", vc = {
	center: "polygon",
	northArrow: "legend_compass",
	legend: {
		zeitraum: "legend_zeitraum",
		zaehlwert: "legend_zaehlwert",
		verkehrsart: "legend_verkehrsart_line0",
		verkehrsartFormel1: "legend_verkehrsart_line1",
		verkehrsartFormel2: "legend_verkehrsart_line2",
		verkehrsartFormel3: "legend_verkehrsart_line3"
	},
	metadata: {
		zaehlstelle: "legend_zaehlstelle",
		stadtbezirk: "legend_stadtbezirk",
		datum: "legend_datum"
	},
	scale: {
		group: "legend_line_scale",
		half: "legend_line_scale_half",
		max: "legend_line_scale_max"
	}
}, yc = {
	above: "street_above",
	middle: "street_middle",
	below: "street_below"
};
// src/core/SvgText.ts
function bc(e) {
	return typeof e == "object" ? e : { text: e };
}
function xc(e, t, n) {
	if (n === void 0) return !1;
	let r = bc(n);
	return e.visible(t, r.text !== void 0), e.text(t, r.text), e.color(t, r.color), e.bold(t, r.bold ?? !1), r.text !== void 0;
}
// src/core/SvgRenderer.ts
var Sc = "image/svg+xml";
function Cc() {
	let e = new DOMParser().parseFromString(_c, Sc), t = /* @__PURE__ */ new Map();
	for (let n of e.querySelectorAll("[id]")) t.set(n.id, n);
	return t;
}
var wc = Cc();
function Tc(e, t, n) {
	let r = wc.get(t);
	if (!r) throw Error(`[SVG] Legenden-Vorlage "${t}" nicht gefunden.`);
	let i = bc(n), a = r.cloneNode(!0);
	a.textContent = String(i.text ?? ""), i.bold !== void 0 && (a.style.fontWeight = i.bold ? "bold" : "normal"), i.color !== void 0 && (a.style.fill = i.color), e.append(a);
}
function Ec(e, t, n, r, i) {
	let a = wc.get("legend");
	if (!a) throw Error("[SVG] Legenden-Gruppe \"legend\" nicht gefunden.");
	let o = a.cloneNode(!1);
	for (let [e, t] of Object.entries(vc.legend)) {
		let r = n[e];
		r !== void 0 && Tc(o, t, r);
	}
	for (let [e, n] of Object.entries(vc.metadata)) {
		let r = t[e];
		r !== void 0 && Tc(o, n, r);
	}
	if (r === !0) {
		let e = wc.get(vc.northArrow);
		if (!e) throw Error("[SVG] Nordpfeil-Vorlage nicht gefunden.");
		o.append(e.cloneNode(!0));
	}
	if (i !== void 0) {
		let e = wc.get(vc.scale.group);
		if (!e) throw Error("[SVG] Skalen-Vorlage nicht gefunden.");
		let t = e.cloneNode(!0);
		o.append(t);
		let n = new gc(t);
		n.text(vc.scale.half, i.half), n.text(vc.scale.max, i.max);
	}
	o.childElementCount > 0 && e.append(o);
}
// src/core/SvgRuntime.ts
function Dc(e, t, n) {
	if (!e) return;
	e.replaceChildren();
	let r = document.createElementNS("http://www.w3.org/2000/svg", "svg");
	r.setAttribute("xmlns", "http://www.w3.org/2000/svg"), r.setAttribute("viewBox", "0 0 1400 1400"), r.style.display = "block", r.style.width = "100%", r.style.height = "auto";
	let i = document.createElementNS("http://www.w3.org/2000/svg", "style");
	return i.setAttribute(`data-${n.toLowerCase()}-styles`, ""), i.textContent = t, r.append(i), e.append(r), r;
}
function Oc(e) {
	if (!e) throw Error("SVG noch nicht erstellt");
	let t = e.cloneNode(!0);
	return t.style.removeProperty("display"), t.style.removeProperty("width"), t.style.removeProperty("height"), t.setAttribute("width", "400mm"), t.setAttribute("height", "400mm"), new Blob([new XMLSerializer().serializeToString(t)], { type: "image/svg+xml;charset=utf-8" });
}
// src/core/ZodProps.ts
function kc(e) {
	return Object.keys(e.shape);
}
function Ac(e) {
	return e.issues.flatMap((e) => e.code === "unrecognized_keys" ? e.keys.map((t) => ({
		field: [...e.path, t].join("."),
		message: `Unbekanntes Feld: ${t}`
	})) : [{
		field: e.path.join("."),
		message: e.message
	}]);
}
// node_modules/zod/v4/core/util.js
function jc(e) {
	let t = Object.values(e).filter((e) => typeof e == "number");
	return Object.entries(e).filter(([e, n]) => t.indexOf(+e) === -1).map(([e, t]) => t);
}
function Mc(e, t = "|") {
	return e.map((e) => rl(e)).join(t);
}
function Nc(e, t) {
	return typeof t == "bigint" ? t.toString() : t;
}
var Pc = class {
	constructor(e) {
		this._getter = e, this._value = void 0;
	}
	get value() {
		let e = this._getter;
		return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
	}
};
function Fc(e) {
	return new Pc(e);
}
function Ic(e) {
	return e == null;
}
function Lc(e) {
	let t = +!!e.startsWith("^"), n = e.endsWith("$") ? e.length - 1 : e.length;
	return e.slice(t, n);
}
function Rc(e, t) {
	let n = e / t, r = Math.round(n), i = 4 * 2 ** -52 * Math.max(Math.abs(n), 1);
	return Math.abs(n - r) < i ? 0 : n - r;
}
function zc(e, t, n) {
	Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}
function Bc(e) {
	let t = Object.getOwnPropertyDescriptor(e, "shape");
	return t?.get ? t.get.raw : t?.value;
}
function Vc(e) {
	return Bc(e._zod.def) ?? e._zod.def.shape;
}
function Hc(e, t, n) {
	Object.defineProperty(e, t, {
		get() {
			let e = n();
			return zc(this, t, e), e;
		},
		enumerable: !0,
		configurable: !0
	});
}
function Uc(e, t, n) {
	t in e ? zc(e, t, n) : e[t] = n;
}
function Wc(e, t, n, r) {
	let i = Vc(t);
	for (let a of n) {
		let n = Object.getOwnPropertyDescriptor(i, a);
		n.enumerable && (n.get ? Hc(e, a, () => {
			let e = t._zod.def.shape[a];
			return r ? r(e, a) : e;
		}) : Uc(e, a, r ? r(n.value, a) : n.value));
	}
}
function Gc(e, t) {
	for (let n of Reflect.ownKeys(t)) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.enumerable && (r.get ? Hc(e, n, () => t[n]) : Uc(e, n, r.value));
	}
}
function Kc(...e) {
	let t = {};
	for (let n of e) {
		let e = Object.getOwnPropertyDescriptors(n);
		Object.assign(t, e);
	}
	return Object.defineProperties({}, t);
}
function qc(e) {
	return JSON.stringify(e);
}
function Jc(e) {
	return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var Yc = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function Xc(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var Zc = /* @__PURE__*/ Fc(() => {
	if (Kl.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
	try {
		return Function(""), !0;
	} catch {
		return !1;
	}
});
function Qc(e) {
	if (Xc(e) === !1) return !1;
	let t = e.constructor;
	if (t === void 0 || typeof t != "function") return !0;
	let n = t.prototype;
	return Xc(n) !== !1 && Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") !== !1;
}
function $c(e) {
	return Qc(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var el = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function tl(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function nl(e, t, n) {
	let r = new e._zod.constr(t ?? e._zod.def);
	return (!t || n?.parent) && (r._zod.parent = e), r;
}
function V(e) {
	let t = e;
	if (!t) return {};
	if (typeof t == "string") return { error: () => t };
	if (t?.message !== void 0) {
		if (t?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
		t.error = t.message;
	}
	return delete t.message, typeof t.error == "string" ? {
		...t,
		error: () => t.error
	} : t;
}
function rl(e) {
	return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function il(e) {
	return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var al = {
	safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
	int32: [-2147483648, 2147483647],
	uint32: [0, 4294967295],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, ol = {
	int64: [/* @__PURE__*/ BigInt("-9223372036854775808"), /* @__PURE__*/ BigInt("9223372036854775807")],
	uint64: [/* @__PURE__*/ BigInt(0), /* @__PURE__*/ BigInt("18446744073709551615")]
};
function sl(e, t) {
	let n = e._zod.def, r = n.checks;
	if (r && r.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements");
	let i = {};
	return Wc(i, e, cl(e, t)), nl(e, Kc(n, {
		shape: i,
		checks: []
	}));
}
function cl(e, t) {
	let n = Vc(e), r = [];
	for (let e of Reflect.ownKeys(t)) {
		if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable) throw Error(`Unrecognized key: "${String(e)}"`);
		t[e] && r.push(e);
	}
	return r;
}
function ll(e, t) {
	let n = e._zod.def, r = n.checks;
	if (r && r.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements");
	let i = new Set(cl(e, t)), a = {};
	return Wc(a, e, Reflect.ownKeys(Vc(e)).filter((e) => !i.has(e))), nl(e, Kc(n, {
		shape: a,
		checks: []
	}));
}
function ul(e, t) {
	if (!Qc(t)) throw Error("Invalid input to extend: expected a plain object");
	let n = e._zod.def.checks;
	if (n && n.length > 0) {
		let n = Vc(e);
		for (let e of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, e) !== void 0) throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	}
	return nl(e, Kc(e._zod.def, { shape: dl(e, t) }));
}
function dl(e, t) {
	let n = {};
	return Wc(n, e, Reflect.ownKeys(Vc(e))), Gc(n, t), n;
}
function fl(e, t) {
	if (!Qc(t)) throw Error("Invalid input to safeExtend: expected a plain object");
	return nl(e, Kc(e._zod.def, { shape: dl(e, t) }));
}
function pl(e, t) {
	if (!t?._zod?.def) throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
	if (e._zod.def.checks?.length) throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
	let n = {};
	return Wc(n, e, Reflect.ownKeys(Vc(e))), Wc(n, t, Reflect.ownKeys(Vc(t))), nl(e, Kc(e._zod.def, {
		shape: n,
		get catchall() {
			return t._zod.def.catchall;
		},
		checks: t._zod.def.checks ?? []
	}));
}
function ml(e, t, n, r = "partial") {
	let i = t._zod.def.checks;
	if (i && i.length > 0) throw Error(`.${r}() cannot be used on object schemas containing refinements`);
	let a = n ? new Set(cl(t, n)) : void 0, o = {};
	return Wc(o, t, Reflect.ownKeys(Vc(t)), e && ((t, n) => a && !a.has(n) ? t : new e({
		type: "optional",
		innerType: t
	}))), nl(t, Kc(t._zod.def, {
		shape: o,
		checks: []
	}));
}
function hl(e, t, n) {
	let r = n ? new Set(cl(t, n)) : void 0, i = {};
	return Wc(i, t, Reflect.ownKeys(Vc(t)), (t, n) => r && !r.has(n) ? t : new e({
		type: "nonoptional",
		innerType: t
	})), nl(t, Kc(t._zod.def, { shape: i }));
}
function gl(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
	return !1;
}
function _l(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue === !1) return !0;
	return !1;
}
function vl(e, t) {
	return t.map((t) => {
		var n;
		return (n = t).path ?? (n.path = []), t.path.unshift(e), t;
	});
}
function yl(e) {
	return typeof e == "string" ? e : e?.message;
}
function bl(e) {
	let t = [];
	for (let n of e ?? []) {
		let e = n._zod.def;
		if (!/_(length|size)$|_equals$/.test(e.check)) break;
		let r = e.maximum ?? e.length ?? e.size;
		r >= 0 && t.push([r, n]);
	}
	return t;
}
function xl(e, t, n) {
	var r;
	for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function Sl(e, t, n) {
	var r;
	let i = e.inst?._zod?.traits;
	i?.has("$ZodType") && (i.has("$ZodCheck") ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst);
	let a = e.schema === e.inst ? void 0 : e.schema?._zod.def?.error, o = e.message ? e.message : yl(e.inst?._zod.def?.error?.(e)) ?? yl(a?.(e)) ?? yl(t?.error?.(e)) ?? yl(n.customError?.(e)) ?? yl(n.localeError?.(e)) ?? "Invalid input", s = {};
	for (let t of Object.keys(e)) t !== "inst" && t !== "schema" && t !== "continue" && t !== "input" && t !== "__proto__" && (s[t] = e[t]);
	return s.path ??= [], s.message = o, t?.reportInput && (s.input = e.input), s;
}
var Cl = /[\uD800-\uDBFF]/;
function wl(e) {
	let t = e.length;
	if (!Cl.test(e)) return t;
	let n = t;
	for (let r = 0; r < t - 1; r++) (e.charCodeAt(r) & 64512) == 55296 && (e.charCodeAt(r + 1) & 64512) == 56320 && (n--, r++);
	return n;
}
function Tl(e) {
	return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function El(e) {
	let t = typeof e;
	switch (t) {
		case "number": return Number.isNaN(e) ? "nan" : "number";
		case "object": {
			if (e === null) return "null";
			if (Array.isArray(e)) return "array";
			let t = e;
			if (t && Object.getPrototypeOf(t) !== Object.prototype && "constructor" in t && t.constructor) return t.constructor.name;
		}
	}
	return t;
}
function Dl(...e) {
	let [t, n, r] = e;
	return typeof t == "string" ? {
		message: t,
		code: "custom",
		input: n,
		inst: r
	} : { ...t };
}
function Ol(e, t) {
	for (let n in t) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.get ? Object.defineProperty(e, n, {
			...r,
			enumerable: !1
		}) : Ml(e, n, r.value);
	}
}
function kl(e, t, n, r = !0) {
	return Object.defineProperty(e, t, {
		configurable: !0,
		writable: !0,
		enumerable: r,
		value: n
	}), n;
}
function Al(e, t, n) {
	return kl(e, t, n, !1);
}
/* @__NO_SIDE_EFFECTS__ */
function jl(e, t) {
	for (let n in e) {
		let r = e[n];
		Object.defineProperty(t, n, {
			configurable: !0,
			enumerable: !0,
			get() {
				return kl(this, n, r(this));
			},
			set(e) {
				kl(this, n, e);
			}
		});
	}
	return t;
}
function Ml(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		get() {
			return this == null ? n : kl(this, t, n.bind(this));
		},
		set(e) {
			kl(this, t, e);
		}
	});
}
function Nl(e, t) {
	let n = Object.getPrototypeOf(e);
	return t in n ? void 0 : n;
}
var Pl, Fl = !1, Il = {
	configurable: !0,
	get() {
		Fl = !0;
	}
};
function H(e, t, n) {
	let r = Object.getPrototypeOf(e._zod);
	t in r && Pl !== e._zod ? Pl = void 0 : (Pl = e._zod, Object.defineProperty(r, t, {
		configurable: !0,
		get() {
			Object.defineProperty(this, t, Il);
			let e = Fl;
			Fl = !1;
			try {
				let r = n(this);
				return Fl ? delete this[t] : Object.defineProperty(this, t, {
					configurable: !0,
					writable: !0,
					value: r
				}), Fl ||= e, r;
			} catch (n) {
				throw delete this[t], Fl ||= e, n;
			}
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				value: e
			});
		}
	}));
}
function Ll(e, t, n, r) {
	let i = Nl(e, t);
	i && Object.defineProperty(i, t, {
		configurable: !0,
		get() {
			let e = {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: void 0
			};
			return Object.defineProperty(this, t, e), e.value = n(this), Object.defineProperty(this, t, e), e.value;
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: e
			});
		}
	});
}
var Rl = "~constantCatch";
function zl(e) {
	let t = () => e;
	return t[Rl] = !0, t;
}
// node_modules/zod/v4/core/core.js
var Bl, Vl = {
	value: void 0,
	enumerable: !1
}, Hl = "captureStackTrace" in Error ? Error : null;
function Ul(e) {
	let t = Hl;
	if (t) {
		let n = t.stackTraceLimit;
		if (typeof n == "number") {
			try {
				t.stackTraceLimit = 0;
			} catch {
				return Hl = null, new e();
			}
			try {
				return new e();
			} finally {
				t.stackTraceLimit = n;
			}
		}
	}
	return new e();
}
/* @__NO_SIDE_EFFECTS__ */
function U(e, t, n, r) {
	let i = {};
	function a(e) {
		this.def = e, this.constr = d, this.traits = /* @__PURE__ */ new Set();
	}
	a.prototype = i;
	let o = n, s = o && /* @__PURE__ */ new WeakSet();
	function c(n, r) {
		if (!n._zod) {
			Vl.value = new a(r);
			try {
				Object.defineProperty(n, "_zod", Vl);
			} finally {
				Vl.value = void 0;
			}
		} else if (n._zod.traits.has(e)) return;
		if (n._zod.traits.add(e), t(n, r), s) {
			let e = Object.getPrototypeOf(n), t = n._zod.constr.prototype, r = e;
			for (; r && r !== t;) r = Object.getPrototypeOf(r);
			let i = r ?? e;
			s.has(i) || (s.add(i), Ol(i, o));
		}
		let i = d.prototype;
		for (let e in i) Object.prototype.hasOwnProperty.call(i, e) && (e in n || (n[e] = i[e].bind(n)));
	}
	let l = r?.Parent ?? Object;
	class u extends l {}
	Object.defineProperty(u, "name", { value: e });
	function d(e) {
		let t = r?.Parent ? Ul(u) : this;
		c(t, e);
		let n = t._zod.deferred;
		if (n) {
			for (let e of n) e();
			t._zod.deferred = void 0;
		}
		let i = globalThis.__zod_globalConfig?.postProcessor;
		return i && i(t), t;
	}
	return Object.defineProperty(d, "init", { value: c }), Object.defineProperty(d, Symbol.hasInstance, { value: (t) => r?.Parent && t instanceof r.Parent ? !0 : t?._zod?.traits?.has(e) }), Object.defineProperty(d, "name", { value: e }), d;
}
var Wl = class extends Error {
	constructor() {
		super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
	}
}, Gl = class extends Error {
	constructor(e) {
		super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
	}
};
(Bl = globalThis).__zod_globalConfig ?? (Bl.__zod_globalConfig = {});
var Kl = globalThis.__zod_globalConfig;
function ql(e) {
	return e && Object.assign(Kl, e), Kl;
}
// node_modules/zod/v4/core/errors.js
function Jl() {
	let e = this._zod;
	return e.message ??= JSON.stringify(e.def, Nc, 2), e.message;
}
function Yl(e) {
	this._zod.message = e;
}
var Xl = {
	get: Jl,
	set: Yl,
	enumerable: !0,
	configurable: !0
}, Zl = {
	value: void 0,
	enumerable: !1
}, Ql = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), $l = /* @__PURE__ */ U("$ZodError", (e, t) => {
	e.name = "$ZodError", Zl.value = t, Object.defineProperty(e, "issues", Zl), Zl.value = void 0, Object.defineProperty(e, "message", Xl);
	let n = Object.getPrototypeOf(e);
	Ql.has(n) || (Ql.add(n), Object.defineProperty(n, "toString", {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = () => this.message;
			return Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	}));
});
function eu(e, t, n) {
	return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
		value: n(),
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : e[t] = n()), e[t];
}
function tu(e, t = (e) => e.message) {
	let n = {}, r = [];
	for (let i of e.issues) i.path.length > 0 ? eu(n, i.path[0], () => []).push(t(i)) : r.push(t(i));
	return {
		formErrors: r,
		fieldErrors: n
	};
}
function nu(e, t = (e) => e.message) {
	let n = { _errors: [] }, r = (e, i = []) => {
		for (let a of e.issues) if (a.code === "invalid_union" && a.errors.length) a.errors.map((e) => r({ issues: e }, [...i, ...a.path]));
		else if (a.code === "invalid_key") r({ issues: a.issues }, [...i, ...a.path]);
		else if (a.code === "invalid_element") r({ issues: a.issues }, [...i, ...a.path]);
		else {
			let e = [...i, ...a.path];
			if (e.length === 0) n._errors.push(t(a));
			else {
				let r = n, i = 0;
				for (; i < e.length;) {
					let n = e[i], o = i === e.length - 1;
					if (n === "_errors") {
						o && r._errors.push(t(a)), i++;
						continue;
					}
					Object.prototype.hasOwnProperty.call(r, n) || Object.defineProperty(r, n, {
						value: { _errors: [] },
						enumerable: !0,
						writable: !0,
						configurable: !0
					});
					let s = r[n];
					o && s._errors.push(t(a)), r = s, i++;
				}
			}
		}
	};
	return r(e), n;
}
// node_modules/zod/v4/core/parse.js
function ru(e, t) {
	return {
		callee: t?.callee ?? e,
		Err: t?.Err
	};
}
var iu = (e) => {
	let t = (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !1
		} : { async: !1 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise) throw new Wl();
		if (s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => Sl(e, o, ql())));
			throw Yc(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, au = (e) => {
	let t = async (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !0
		} : { async: !0 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise && (s = await s), s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => Sl(e, o, ql())));
			throw Yc(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, ou = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		async: !1
	} : { async: !1 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	if (a instanceof Promise) throw new Wl();
	return a.issues.length ? su(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
};
function su(e, t, n) {
	let r;
	return {
		success: !1,
		get error() {
			return r || (r = new e(t.map((e) => Sl(e, n, ql()))), t = void 0, n = void 0), r;
		},
		set error(e) {
			r = e, t = void 0, n = void 0;
		}
	};
}
var cu = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		async: !0
	} : { async: !0 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	return a instanceof Promise && (a = await a), a.issues.length ? su(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
}, lu = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), uu = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), du = ((e, t, n) => {
	let r = e._zod.bag.validator;
	if (r !== void 0) {
		if (r(t) !== lu) return !0;
		if (r.definite === !0 && n === void 0) return !1;
	}
	return fu(e, t, n);
});
function fu(e, t, n) {
	let r = n ? {
		...n,
		async: !1,
		abortEarly: !0
	} : {
		async: !1,
		abortEarly: !0
	}, i = e._zod.bag.fallbackRun, a;
	if (i ? (r[uu] = !0, a = i({
		value: t,
		issues: []
	}, r)) : a = e._zod.run({
		value: t,
		issues: []
	}, r), a instanceof Promise) throw new Wl();
	return a.issues.length === 0;
}
var pu = async (e, t, n) => {
	let r = n ? {
		...n,
		async: !0,
		abortEarly: !0
	} : {
		async: !0,
		abortEarly: !0
	}, i = e._zod.run({
		value: t,
		issues: []
	}, r);
	return i instanceof Promise && (i = await i), i.issues.length === 0;
}, mu = (e) => {
	let t = iu(e), n = (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return t(e, r, o, ru(n, a));
	};
	return n;
}, hu = (e) => {
	let t = iu(e), n = (e, r, i, a) => t(e, r, i, ru(n, a));
	return n;
}, gu = (e) => {
	let t = au(e), n = async (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return await t(e, r, o, ru(n, a));
	};
	return n;
}, _u = (e) => {
	let t = au(e), n = async (e, r, i, a) => await t(e, r, i, ru(n, a));
	return n;
}, vu = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return ou(e)(t, n, i);
}, yu = (e) => (t, n, r) => ou(e)(t, n, r), bu = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return cu(e)(t, n, i);
}, xu = (e) => async (t, n, r) => cu(e)(t, n, r), Su = /^[cC][0-9a-z]{6,}$/, Cu = /^[0-9a-z]+$/, wu = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Tu = /^[0-9a-vA-V]{20}$/, Eu = /^[A-Za-z0-9]{27}$/, Du = /^[a-zA-Z0-9_-]{21}$/;
function Ou(e) {
	return RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var ku = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Au = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, ju = (e) => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Mu = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Nu = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Pu() {
	return new RegExp(Nu, "u");
}
var Fu = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Iu = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Lu = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Ru = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, zu = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Bu = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Vu = /^https?$/, Hu = /^\+[1-9]\d{6,14}$/, Uu = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Wu(e) {
	return RegExp(`^${e}$`);
}
var Gu = /*@__PURE__*/ Wu(Uu);
function Ku(e) {
	let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
	return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function qu(e) {
	return RegExp(`^${Ku(e)}$`);
}
function Ju(e) {
	let t = ["Z"];
	e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
	let n = `${Ku({
		precision: e.precision,
		seconds: !0
	})}(?:${t.join("|")})`, r = e.local ? `${n}|${Ku({ precision: e.precision })}` : n;
	return RegExp(`^${Uu}T(?:${r})$`);
}
var Yu = /^[\s\S]{0,}$/, Xu = /^-?\d+$/, Zu = /^-?\d+(?:\.\d+)?$/, Qu = /^(?:true|false)$/i, $u = /^[^A-Z]*$/, ed = /^[^a-z]*$/, W = /*@__PURE__*/ U("$ZodCheck", (e, t) => {
	var n;
	e._zod ??= {}, e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), td = (e) => {
	let t = e.value;
	return !Ic(t) && t.length !== void 0;
}, nd = {
	number: "number",
	bigint: "bigint",
	object: "date"
}, rd = /*@__PURE__*/ U("$ZodCheckLessThan", (e, t) => {
	W.init(e, t);
	let n = nd[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
			origin: nd[typeof r.value] ?? n,
			code: "too_big",
			maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), id = /*@__PURE__*/ U("$ZodCheckGreaterThan", (e, t) => {
	W.init(e, t);
	let n = nd[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
			origin: nd[typeof r.value] ?? n,
			code: "too_small",
			minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), ad = /*@__PURE__*/ U("$ZodCheckMultipleOf", (e, t) => {
	W.init(e, t), e._zod.check = (n) => {
		if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
		(typeof n.value == "bigint" ? t.value !== BigInt(0) && n.value % t.value === BigInt(0) : Rc(n.value, t.value) === 0) || n.issues.push({
			origin: typeof n.value,
			code: "not_multiple_of",
			divisor: t.value,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), od = /*@__PURE__*/ U("$ZodCheckNumberFormat", (e, t) => {
	W.init(e, t), t.format = t.format || "float64";
	let n = t.format?.includes("int"), r = n ? "int" : "number", [i, a] = al[t.format];
	e._zod.check = (o) => {
		let s = o.value;
		if (n) {
			if (!Number.isInteger(s)) {
				o.issues.push({
					expected: r,
					format: t.format,
					code: "invalid_type",
					continue: !1,
					input: s,
					inst: e
				});
				return;
			}
			if (!Number.isSafeInteger(s)) {
				s > 0 ? o.issues.push({
					input: s,
					code: "too_big",
					maximum: 2 ** 53 - 1,
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				}) : o.issues.push({
					input: s,
					code: "too_small",
					minimum: -(2 ** 53 - 1),
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				});
				return;
			}
		}
		s < i && o.issues.push({
			origin: "number",
			input: s,
			code: "too_small",
			minimum: i,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		}), s > a && o.issues.push({
			origin: "number",
			input: s,
			code: "too_big",
			maximum: a,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		});
	};
}), sd = /*@__PURE__*/ U("$ZodCheckMaxLength", (e, t) => {
	var n;
	W.init(e, t), (n = e._zod.def).when ?? (n.when = td), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i > t.maximum ? wl(r) : i) <= t.maximum) return;
		let a = Tl(r);
		n.issues.push({
			origin: a,
			code: "too_big",
			maximum: t.maximum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), cd = /*@__PURE__*/ U("$ZodCheckMinLength", (e, t) => {
	var n;
	W.init(e, t), (n = e._zod.def).when ?? (n.when = td), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i >= t.minimum && i < t.minimum * 2 ? wl(r) : i) >= t.minimum) return;
		let a = Tl(r);
		n.issues.push({
			origin: a,
			code: "too_small",
			minimum: t.minimum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), ld = /*@__PURE__*/ U("$ZodCheckLengthEquals", (e, t) => {
	var n;
	W.init(e, t), (n = e._zod.def).when ?? (n.when = td), e._zod.check = (n) => {
		let r = n.value, i = r.length, a = typeof r == "string" && i >= t.length && i <= t.length * 2 ? wl(r) : i;
		if (a === t.length) return;
		let o = Tl(r), s = a > t.length;
		n.issues.push({
			origin: o,
			...s ? {
				code: "too_big",
				maximum: t.length
			} : {
				code: "too_small",
				minimum: t.length
			},
			inclusive: !0,
			exact: !0,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), ud = /*@__PURE__*/ U("$ZodCheckStringFormat", (e, t) => {
	var n, r;
	W.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: t.format,
			input: n.value,
			...t.pattern ? { pattern: t.pattern.toString() } : {},
			inst: e,
			continue: !t.abort
		});
	}) : (r = e._zod).check ?? (r.check = () => {});
}), dd = /*@__PURE__*/ U("$ZodCheckRegex", (e, t) => {
	ud.init(e, t), e._zod.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "regex",
			input: n.value,
			pattern: t.pattern.toString(),
			inst: e,
			continue: !t.abort
		});
	};
}), fd = /*@__PURE__*/ U("$ZodCheckLowerCase", (e, t) => {
	t.pattern ??= $u, ud.init(e, t);
}), pd = /*@__PURE__*/ U("$ZodCheckUpperCase", (e, t) => {
	t.pattern ??= ed, ud.init(e, t);
}), md = /*@__PURE__*/ U("$ZodCheckIncludes", (e, t) => {
	W.init(e, t);
	let n = tl(t.includes);
	t.pattern = new RegExp(typeof t.position == "number" ? `^.{${t.position},}${n}` : n), e._zod.check = (n) => {
		n.value.includes(t.includes, t.position) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "includes",
			includes: t.includes,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), hd = /*@__PURE__*/ U("$ZodCheckStartsWith", (e, t) => {
	W.init(e, t);
	let n = RegExp(`^${tl(t.prefix)}.*`);
	t.pattern ??= n, e._zod.check = (n) => {
		n.value.startsWith(t.prefix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "starts_with",
			prefix: t.prefix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), gd = /*@__PURE__*/ U("$ZodCheckEndsWith", (e, t) => {
	W.init(e, t);
	let n = RegExp(`.*${tl(t.suffix)}$`);
	t.pattern ??= n, e._zod.check = (n) => {
		n.value.endsWith(t.suffix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "ends_with",
			suffix: t.suffix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), _d = /*@__PURE__*/ U("$ZodCheckOverwrite", (e, t) => {
	W.init(e, t), e._zod.check = (e) => {
		e.value = t.tx(e.value);
	};
}), vd = class {
	constructor(e = [], t = {}) {
		this.content = [], this.indent = 0, this.args = e, this.closed = t;
	}
	indented(e) {
		this.indent += 1;
		try {
			e(this);
		} finally {
			--this.indent;
		}
	}
	write(e) {
		if (typeof e == "function") {
			e(this, { execution: "sync" }), e(this, { execution: "async" });
			return;
		}
		let t = e.split("\n").filter((e) => e), n = Math.min(...t.map((e) => e.length - e.trimStart().length)), r = t.map((e) => e.slice(n)).map((e) => " ".repeat(this.indent * 2) + e);
		for (let e of r) this.content.push(e);
	}
	compile() {
		let e = Function, t = this?.content ?? [""];
		return new e(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${t.join("\n")}\n};`)(...Object.values(this.closed));
	}
}, yd = {
	major: 4,
	minor: 6,
	patch: 7
}, G = /*@__PURE__*/ U("$ZodType", (e, t) => {
	var n;
	e ??= {}, e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = yd;
	let r = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...r ?? []] : r?.length ? [...r] : [];
	for (let t of i) for (let n of t._zod.onattach) n(e);
	if (i.length === 0) (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
		e._zod.run = e._zod.parse;
	});
	else {
		let t = (t, n, r) => {
			if (t.memo) return t;
			let i = gl(t), a;
			for (let o of n) {
				if (o._zod.def.when) {
					if (_l(t) || !o._zod.def.when(t)) continue;
				} else if (i) continue;
				let n = t.issues.length, s = o._zod.check(t);
				if (s instanceof Promise && r?.async === !1) throw new Wl();
				if (a || s instanceof Promise) a = (a ?? Promise.resolve()).then(async () => {
					await s, t.issues.length !== n && (xl(t.issues, n, e), i ||= gl(t, n));
				});
				else {
					if (t.issues.length === n) continue;
					xl(t.issues, n, e), i ||= gl(t, n);
				}
			}
			return a ? a.then(() => t) : t;
		}, n = (n, r, a) => {
			if (gl(n)) return n.aborted = !0, n;
			let o = t(r, i, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new Wl();
				return o.then((t) => e._zod.parse(t, a));
			}
			return e._zod.parse(o, a);
		};
		e._zod.run = (r, a) => {
			if (a.skipChecks) return e._zod.parse(r, a);
			if (a.direction === "backward") {
				let t = e._zod.parse({
					value: r.value,
					issues: []
				}, {
					...a,
					skipChecks: !0
				});
				return t instanceof Promise ? t.then((e) => n(e, r, a)) : n(t, r, a);
			}
			let o = e._zod.parse(r, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new Wl();
				return o.then((e) => t(e, i, a));
			}
			return t(o, i, a);
		};
	}
}, {
	get "~standard"() {
		return Al(this, "~standard", Sd(this));
	},
	set "~standard"(e) {
		kl(this, "~standard", e);
	}
}), bd = (e, t) => e.issues.length ? { issues: e.issues.map((e) => Sl(e, t, ql())) } : { value: e.value };
async function xd(e, t) {
	let n = { async: !0 };
	return bd(await e._zod.run({
		value: t,
		issues: []
	}, n), n);
}
function Sd(e) {
	return {
		validate: (t) => {
			let n = { async: !1 };
			try {
				let r = e._zod.run({
					value: t,
					issues: []
				}, n);
				if (!(r instanceof Promise)) return bd(r, n);
			} catch {}
			return xd(e, t);
		},
		vendor: "zod",
		version: 1
	};
}
var Cd = /*@__PURE__*/ U("$ZodString", (e, t) => {
	G.init(e, t), e._zod.pattern = t.pattern ?? Yu, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = String(n.value);
		} catch {}
		return typeof n.value == "string" || n.issues.push({
			expected: "string",
			code: "invalid_type",
			input: n.value,
			inst: e
		}), n;
	};
}), K = /*@__PURE__*/ U("$ZodStringFormat", (e, t) => {
	ud.init(e, t), Cd.init(e, t);
}), wd = /*@__PURE__*/ U("$ZodGUID", (e, t) => {
	t.pattern ??= Au, K.init(e, t);
}), Td = /*@__PURE__*/ U("$ZodUUID", (e, t) => {
	if (t.version) {
		let e = {
			v1: 1,
			v2: 2,
			v3: 3,
			v4: 4,
			v5: 5,
			v6: 6,
			v7: 7,
			v8: 8
		}[t.version];
		if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
		t.pattern ??= ju(e);
	} else t.pattern ??= ju();
	K.init(e, t);
}), Ed = /*@__PURE__*/ U("$ZodEmail", (e, t) => {
	t.pattern ??= Mu, K.init(e, t);
});
function Dd(e) {
	try {
		return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
	} catch {
		return !1;
	}
}
function Od(e, t) {
	return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? Dd(e) || 2 : kd(e, t);
}
function kd(e, t) {
	if (!t.normalize && t.protocol?.source === Vu.source && !/^https?:\/\//i.test(e)) return 1;
	try {
		if (typeof URL < "u") {
			let t = URL;
			if (typeof t.parse == "function") return t.parse(e) ?? 2;
		}
		return new URL(e);
	} catch {
		return 2;
	}
}
var Ad = /[\t\n\r]/g;
function jd(e) {
	return e.replace(Ad, "");
}
function Md(e, t) {
	return t.lastIndex = 0, t.test(e.hostname);
}
function Nd(e, t) {
	return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var Pd = /*@__PURE__*/ U("$ZodURL", (e, t) => {
	K.init(e, t), e._zod.check = (n) => {
		try {
			let r = n.value.trim(), i = Od(r, t);
			if (i === 1) {
				n.issues.push({
					code: "invalid_format",
					format: "url",
					note: "Invalid URL format",
					input: n.value,
					inst: e,
					continue: !t.abort
				});
				return;
			}
			if (i === 2) {
				n.issues.push({
					code: "invalid_format",
					format: "url",
					input: n.value,
					inst: e,
					continue: !t.abort
				});
				return;
			}
			if (i === !0) {
				n.value = jd(r);
				return;
			}
			t.hostname && !Md(i, t.hostname) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: t.hostname.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), t.protocol && !Nd(i, t.protocol) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: t.protocol.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), n.value = t.normalize ? i.href : jd(r);
			return;
		} catch {
			n.issues.push({
				code: "invalid_format",
				format: "url",
				input: n.value,
				inst: e,
				continue: !t.abort
			});
		}
	};
}), Fd = /*@__PURE__*/ U("$ZodEmoji", (e, t) => {
	t.pattern ??= Pu(), K.init(e, t);
}), Id = /*@__PURE__*/ U("$ZodNanoID", (e, t) => {
	if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw Error(`Invalid nanoid length: ${t.length}`);
	t.pattern ??= t.length === void 0 ? Du : Ou(t.length), K.init(e, t);
}), Ld = /*@__PURE__*/ U("$ZodCUID", (e, t) => {
	t.pattern ??= Su, K.init(e, t);
}), Rd = /*@__PURE__*/ U("$ZodCUID2", (e, t) => {
	t.pattern ??= Cu, K.init(e, t);
}), zd = /*@__PURE__*/ U("$ZodULID", (e, t) => {
	t.pattern ??= wu, K.init(e, t);
}), Bd = /*@__PURE__*/ U("$ZodXID", (e, t) => {
	t.pattern ??= Tu, K.init(e, t);
}), Vd = /*@__PURE__*/ U("$ZodKSUID", (e, t) => {
	t.pattern ??= Eu, K.init(e, t);
}), Hd = /*@__PURE__*/ U("$ZodISODateTime", (e, t) => {
	t.pattern ??= Ju(t), K.init(e, t);
}), Ud = /*@__PURE__*/ U("$ZodISODate", (e, t) => {
	t.pattern ??= Gu, K.init(e, t);
}), Wd = /*@__PURE__*/ U("$ZodISOTime", (e, t) => {
	t.pattern ??= qu(t), K.init(e, t);
}), Gd = /*@__PURE__*/ U("$ZodISODuration", (e, t) => {
	t.pattern ??= ku, K.init(e, t);
}), Kd = /*@__PURE__*/ U("$ZodIPv4", (e, t) => {
	t.pattern ??= Fu, K.init(e, t);
}), qd = /^[0-9a-fA-F:.]+$/;
function Jd(e) {
	return qd.test(e) ? Dd(`http://[${e}]`) : !1;
}
var Yd = /*@__PURE__*/ U("$ZodIPv6", (e, t) => {
	t.pattern ??= Iu, K.init(e, t), e._zod.check = (n) => {
		Jd(n.value) || n.issues.push({
			code: "invalid_format",
			format: "ipv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Xd = /*@__PURE__*/ U("$ZodCIDRv4", (e, t) => {
	t.pattern ??= Lu, K.init(e, t);
});
function Zd(e) {
	let t = e.split("/");
	if (t.length !== 2) return !1;
	let [n, r] = t;
	if (!r) return !1;
	let i = Number(r);
	return `${i}` !== r || i < 0 || i > 128 ? !1 : Jd(n);
}
var Qd = /*@__PURE__*/ U("$ZodCIDRv6", (e, t) => {
	t.pattern ??= Ru, K.init(e, t), e._zod.check = (n) => {
		Zd(n.value) || n.issues.push({
			code: "invalid_format",
			format: "cidrv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
});
function $d(e) {
	if (e === "") return !0;
	if (/\s/.test(e) || e.length % 4 != 0) return !1;
	try {
		return atob(e), !0;
	} catch {
		return !1;
	}
}
var ef = /^[0-9a-zA-Z+/]*={0,2}$/, tf = /*@__PURE__*/ U("$ZodBase64", (e, t) => {
	t.pattern ??= ef, K.init(e, t), e._zod.check = (n) => {
		$d(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), nf = /^[A-Za-z0-9_-]*$/;
function rf(e) {
	if (!nf.test(e)) return !1;
	let t = e.replace(/[-_]/g, (e) => e === "-" ? "+" : "/");
	return $d(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var af = /*@__PURE__*/ U("$ZodBase64URL", (e, t) => {
	t.pattern ??= nf, K.init(e, t), e._zod.check = (n) => {
		rf(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), of = /*@__PURE__*/ U("$ZodE164", (e, t) => {
	t.pattern ??= Hu, K.init(e, t);
});
function sf(e, t = null) {
	try {
		let n = e.split(".");
		if (n.length !== 3) return !1;
		let [r] = n;
		if (!r) return !1;
		let i = JSON.parse(atob(r));
		return !("typ" in i && i?.typ !== "JWT" || !i.alg || t && (!("alg" in i) || i.alg !== t));
	} catch {
		return !1;
	}
}
var cf = /*@__PURE__*/ U("$ZodJWT", (e, t) => {
	K.init(e, t), e._zod.check = (n) => {
		sf(n.value, t.alg) || n.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), lf = /*@__PURE__*/ U("$ZodNumber", (e, t) => {
	G.init(e, t), e._zod.pattern = Zu, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = Number(n.value);
		} catch {}
		let i = n.value;
		if (typeof i == "number" && !Number.isNaN(i) && Number.isFinite(i)) return n;
		let a = typeof i == "number" ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : String(i) : void 0;
		return n.issues.push({
			expected: "number",
			code: "invalid_type",
			input: i,
			inst: e,
			...a ? { received: a } : {}
		}), n;
	};
}), uf = /*@__PURE__*/ U("$ZodNumberFormat", (e, t) => {
	od.init(e, t), lf.init(e, t);
}), df = /*@__PURE__*/ U("$ZodBoolean", (e, t) => {
	G.init(e, t), e._zod.pattern = Qu, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = !!n.value;
		} catch {}
		let i = n.value;
		return typeof i == "boolean" || n.issues.push({
			expected: "boolean",
			code: "invalid_type",
			input: i,
			inst: e
		}), n;
	};
}), ff = /*@__PURE__*/ U("$ZodUnknown", (e, t) => {
	G.init(e, t), e._zod.parse = (e) => e;
}), pf = /*@__PURE__*/ U("$ZodNever", (e, t) => {
	G.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
		expected: "never",
		code: "invalid_type",
		input: t.value,
		inst: e
	}), t);
});
function mf(e, t) {
	let n = bl(e._zod.def.checks);
	if (!n.length) return;
	let r = Math.min(...n.map((e) => e[0])), i = e._zod.parse;
	e._zod.parse = (n, a) => {
		let o = t(n.value);
		if (o > r && !a?.skipChecks && a?.direction !== "backward") {
			for (let [t, r] of bl(e._zod.def.checks)) if (o > t && r._zod.def.when(n)) {
				let t = n.issues.length;
				return r._zod.check(n), n.issues[t].continue = !1, xl(n.issues, t, e), n;
			}
		}
		return i(n, a);
	};
}
var hf = (e) => Array.isArray(e) ? e.length : -1;
function gf(e, t, n) {
	e.issues.length && t.issues.push(...vl(n, e.issues)), t.value[n] = e.value;
}
var _f = /*@__PURE__*/ U("$ZodArray", (e, t) => {
	G.init(e, t);
	let n = Kl.memoizer;
	n?.attach(e), e._zod.parse = (r, i) => {
		let a = r.value;
		if (!Array.isArray(a)) return r.issues.push({
			expected: "array",
			code: "invalid_type",
			input: a,
			inst: e
		}), r;
		r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
		let o = [], s = i?.abortEarly;
		for (let e = 0; e < a.length; e++) {
			let n = a[e], c = t.element._zod.run({
				value: n,
				issues: []
			}, i);
			if (c instanceof Promise) o.push(c.then((t) => gf(t, r, e)));
			else if (gf(c, r, e), s && c.issues.length !== 0 && gl(c)) break;
		}
		return o.length ? Promise.all(o).then(() => r) : r;
	}, mf(e, hf);
});
function vf(e, t, n, r, i, a) {
	let o = n in r, s = a === "optional";
	if (o || !s || i !== "optional") {
		if (e.issues.length) {
			if (i !== void 0 && s && !o) return;
			t.issues.push(...vl(n, e.issues));
		}
		!o && i === void 0 ? e.issues.length || t.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [n]
		}) : e.value === void 0 ? (o || i === "defaulted" && !s) && (t.value[n] = void 0) : t.value[n] = e.value;
	}
}
var yf = [];
function bf(e) {
	let t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : yf, i = r.length ? [...t, ...r] : t;
	for (let t of i) if (!e.shape?.[t]?._zod?.traits?.has("$ZodType")) throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
	let a = il(e.shape);
	return {
		...e,
		allKeys: i,
		symbolKeys: r,
		keySet: new Set(t),
		numKeys: t.length,
		optionalKeys: new Set(a)
	};
}
function xf(e, t, n, r, i, a, o) {
	let s = [], c = i.keySet, l = i.catchall._zod, u = l.def.type, d = l.optin, f = l.optout, p = 0;
	for (let i in t) {
		if (o && n.issues.length !== p) {
			if (gl(n, p)) break;
			p = n.issues.length;
		}
		if (c.has(i)) continue;
		if (i === "__proto__") {
			u === "never" && s.push(i);
			continue;
		}
		if (u === "never") {
			s.push(i);
			continue;
		}
		let a = l.run({
			value: t[i],
			issues: []
		}, r);
		a instanceof Promise ? e.push(a.then((e) => vf(e, n, i, t, d, f))) : vf(a, n, i, t, d, f);
	}
	return s.length && n.issues.push({
		code: "unrecognized_keys",
		keys: s,
		input: t,
		inst: a,
		continue: !0
	}), e.length ? Promise.all(e).then(() => n) : n;
}
var Sf = /*@__PURE__*/ U("$ZodObject", (e, t) => {
	G.init(e, t);
	let n = Object.getOwnPropertyDescriptor(t, "shape"), r = n?.get ? n.get.raw : t.shape ?? {};
	if (r) {
		let e = () => {
			let n = { ...r };
			return Object.defineProperty(t, "shape", { value: n }), e.raw = n, n;
		};
		e.raw = r, Object.defineProperty(t, "shape", { get: e });
	}
	let i = Fc(() => bf(t));
	H(e, "propValues", (e) => {
		let t = e.def.shape, n = {};
		for (let e in t) {
			let r = t[e]._zod;
			if (r.values) {
				Object.prototype.hasOwnProperty.call(n, e) || zc(n, e, /* @__PURE__ */ new Set());
				for (let t of r.values) n[e].add(t);
				r.optin !== void 0 && n[e].add(void 0);
			}
		}
		return n;
	});
	let a = Xc, o = t.catchall, s, c = Kl.memoizer;
	c?.attach(e), e._zod.parse = (t, n) => {
		s ??= i.value;
		let r = t.value;
		if (!a(r)) return t.issues.push({
			expected: "object",
			code: "invalid_type",
			input: r,
			inst: e
		}), t;
		t.value = c ? c.alloc(e, t, {}, n) : {};
		let l = [], u = s.shape, d = n?.abortEarly, f = t.issues.length;
		for (let e of s.allKeys) {
			if (d && t.issues.length !== f) {
				if (gl(t, f)) break;
				f = t.issues.length;
			}
			if (e === "__proto__") continue;
			let i = u[e], a = i._zod.optin, o = i._zod.optout, s = i._zod.run({
				value: r[e],
				issues: []
			}, n);
			s instanceof Promise ? l.push(s.then((n) => vf(n, t, e, r, a, o))) : vf(s, t, e, r, a, o);
		}
		return o ? xf(l, r, t, n, i.value, e, d === !0) : l.length ? Promise.all(l).then(() => t) : t;
	};
}), Cf = /*@__PURE__*/ U("$ZodObjectJIT", (e, t) => {
	Sf.init(e, t);
	let n = e._zod.parse, r = Fc(() => bf(t)), i = Kl.memoizer, a = (t) => {
		let n = r.value, a = n.symbolKeys, o = new vd(["payload", "ctx"], {
			shape: t,
			inst: e,
			memo: i,
			syms: a
		}), s = (e) => `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`, c = (e, t) => `
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
		o.write("const input = payload.value;");
		let l = Object.create(null), u = 0;
		for (let e of n.allKeys) l[e] = `key_${u++}`;
		o.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
		for (let e of n.allKeys) {
			if (e === "__proto__") continue;
			let n = l[e], r = typeof e == "symbol" ? `syms[${a.indexOf(e)}]` : qc(e), i = `${r} in input`, u = t[e], d = u?._zod?.optin, f = d !== void 0, p = u?._zod?.optout === "optional";
			if (o.write(`const ${n} = ${s(r)};`), f && p) {
				let e = d === "optional" ? `${n}_present` : `${n}.value !== undefined || ${n}_present`;
				o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n, r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `);
			} else f ? (o.write(`
        if (${n}.issues.length) {${c(n, r)}
        }
      `), d === "defaulted" ? o.write(`newResult[${r}] = ${n}.value;`) : o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `)) : o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n, r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `);
		}
		return o.write("payload.value = newResult;"), o.write("return payload;"), o.compile();
	}, o, s = Xc, c = !Kl.jitless, l = c && Zc.value, u = t.catchall, d;
	e._zod.parse = (i, f) => {
		d ??= r.value;
		let p = i.value;
		return s(p) ? c && l && f?.async === !1 && f.jitless !== !0 ? (o ||= a(t.shape), i = o(i, f), u ? xf([], p, i, f, d, e, f?.abortEarly === !0) : i) : n(i, f) : (i.issues.push({
			expected: "object",
			code: "invalid_type",
			input: p,
			inst: e
		}), i);
	};
});
function wf(e, t, n, r) {
	for (let n of e) if (n.issues.length === 0) return t.value = n.value, t;
	let i = e.filter((e) => !gl(e));
	return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
		code: "invalid_union",
		input: t.value,
		inst: n,
		errors: e.map((e) => e.issues.map((e) => Sl(e, r, ql())))
	}), t);
}
var Tf = /*@__PURE__*/ U("$ZodUnion", (e, t) => {
	G.init(e, t), H(e, "optin", (e) => e.def.options.some((e) => e._zod.optin === "defaulted") ? "defaulted" : e.def.options.some((e) => e._zod.optin !== void 0) ? "optional" : void 0), H(e, "optout", (e) => e.def.options.some((e) => e._zod.optout === "optional") ? "optional" : void 0), H(e, "values", (e) => {
		if (e.def.options.every((e) => e._zod.values)) return new Set(e.def.options.flatMap((e) => Array.from(e._zod.values)));
	}), H(e, "pattern", (e) => {
		if (e.def.options.every((e) => e._zod.pattern)) {
			let t = e.def.options.map((e) => e._zod.pattern);
			return RegExp(`^(${t.map((e) => Lc(e.source)).join("|")})$`);
		}
	});
	let n = t.options.length === 1 ? t.options[0]._zod.run : null;
	e._zod.parse = (r, i) => {
		if (n) return n(r, i);
		let a = !1, o = [];
		for (let e of t.options) {
			let t = e._zod.run({
				value: r.value,
				issues: []
			}, i);
			if (t instanceof Promise) o.push(t), a = !0;
			else {
				if (t.issues.length === 0) return t;
				o.push(t);
			}
		}
		return a ? Promise.all(o).then((t) => wf(t, r, e, i)) : wf(o, r, e, i);
	};
}), Ef = /*@__PURE__*/ U("$ZodIntersection", (e, t) => {
	G.init(e, t), e._zod.parse = (e, n) => {
		let r = e.value, i = t.left._zod.run({
			value: r,
			issues: []
		}, n), a = t.right._zod.run({
			value: r,
			issues: []
		}, n);
		return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([t, n]) => Of(e, t, n)) : Of(e, i, a);
	};
});
function Df(e, t) {
	if (e === t || e instanceof Date && t instanceof Date && +e == +t) return {
		valid: !0,
		data: e
	};
	if (Qc(e) && Qc(t)) {
		let n = Object.keys(t), r = Object.keys(e).filter((e) => n.indexOf(e) !== -1), i = {
			...e,
			...t
		};
		Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
		for (let n of r) {
			if (n === "__proto__") continue;
			let r = Df(e[n], t[n]);
			if (!r.valid) return {
				valid: !1,
				mergeErrorPath: [n, ...r.mergeErrorPath]
			};
			i[n] = r.data;
		}
		return {
			valid: !0,
			data: i
		};
	}
	if (Array.isArray(e) && Array.isArray(t)) {
		if (e.length !== t.length) return {
			valid: !1,
			mergeErrorPath: []
		};
		let n = [];
		for (let r = 0; r < e.length; r++) {
			let i = e[r], a = t[r], o = Df(i, a);
			if (!o.valid) return {
				valid: !1,
				mergeErrorPath: [r, ...o.mergeErrorPath]
			};
			n.push(o.data);
		}
		return {
			valid: !0,
			data: n
		};
	}
	return {
		valid: !1,
		mergeErrorPath: []
	};
}
function Of(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i, a = /* @__PURE__ */ new Map(), o = (e, t) => {
		let n;
		if (e.code === "unrecognized_keys" && !e.path?.length) i ??= e, n = e.keys;
		else if (e.code === "invalid_key" && e.origin === "record" && e.path?.length === 1) {
			let t = String(e.path[0]);
			a.has(t) || a.set(t, e), n = [t];
		} else return !1;
		for (let e of n) r.has(e) || r.set(e, {}), r.get(e)[t] = !0;
		return !0;
	};
	for (let n of t.issues) o(n, "l") || e.issues.push(n);
	for (let t of n.issues) o(t, "r") || e.issues.push(t);
	let s = [...r].filter(([, e]) => e.l && e.r).map(([e]) => e);
	if (s.length) {
		let t = i ? s.filter((e) => i.keys.includes(e)) : [];
		t.length && e.issues.push({
			...i,
			keys: t
		});
		for (let n of s) !t.includes(n) && a.has(n) && e.issues.push(a.get(n));
	}
	let c = Df(t.value, n.value);
	if (!c.valid) {
		if (gl(e)) return e;
		throw Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
	}
	return e.value = c.data, e;
}
var kf = /*@__PURE__*/ U("$ZodRecord", (e, t) => {
	G.init(e, t);
	let n = Kl.memoizer;
	n?.attach(e), e._zod.parse = (r, i) => {
		let a = r.value;
		if (!Qc(a)) return r.issues.push({
			expected: "record",
			code: "invalid_type",
			input: a,
			inst: e
		}), r;
		let o = [], s = t.keyType._zod.values;
		if (s && !t.partial) {
			r.value = n ? n.alloc(e, r, {}, i) : {};
			let c = /* @__PURE__ */ new Set();
			for (let n of s) if (typeof n == "string" || typeof n == "number" || typeof n == "symbol") {
				if (c.add(typeof n == "number" ? n.toString() : n), n === "__proto__") continue;
				let s = t.keyType._zod.run({
					value: n,
					issues: []
				}, i);
				if (s instanceof Promise) throw Error("Async schemas not supported in object keys currently");
				if (s.issues.length) {
					r.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: s.issues.map((e) => Sl(e, i, ql())),
						input: n,
						path: [n],
						inst: e
					});
					continue;
				}
				let l = s.value;
				if (l === "__proto__") continue;
				let u = t.valueType._zod.run({
					value: a[n],
					issues: []
				}, i);
				u instanceof Promise ? o.push(u.then((e) => {
					e.issues.length && r.issues.push(...vl(n, e.issues)), r.value[l] = e.value;
				})) : (u.issues.length && r.issues.push(...vl(n, u.issues)), r.value[l] = u.value);
			}
			let l;
			for (let e in a) if (!c.has(e)) {
				if (t.mode === "loose") {
					if (e === "__proto__") continue;
					r.value[e] = a[e];
				} else l ??= [], l.push(e);
			}
			l && l.length > 0 && r.issues.push({
				code: "unrecognized_keys",
				input: a,
				inst: e,
				keys: l,
				continue: !0
			});
		} else {
			r.value = n ? n.alloc(e, r, {}, i) : {};
			let c;
			for (let n of Reflect.ownKeys(a)) {
				if (n === "__proto__" || !Object.prototype.propertyIsEnumerable.call(a, n)) continue;
				let l = t.keyType._zod.run({
					value: n,
					issues: []
				}, i);
				if (l instanceof Promise) throw Error("Async schemas not supported in object keys currently");
				if (typeof n == "string" && Zu.test(n) && l.issues.length) {
					let e = t.keyType._zod.run({
						value: Number(n),
						issues: []
					}, i);
					if (e instanceof Promise) throw Error("Async schemas not supported in object keys currently");
					e.issues.length === 0 && (l = e);
				}
				if (l.issues.length) {
					t.mode === "loose" ? r.value[n] = a[n] : s ? (c ??= [], c.push(n)) : r.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: l.issues.map((e) => Sl(e, i, ql())),
						input: n,
						path: [n],
						inst: e
					});
					continue;
				}
				let u = l.value;
				if (u === "__proto__") continue;
				let d = t.valueType._zod.run({
					value: a[n],
					issues: []
				}, i);
				d instanceof Promise ? o.push(d.then((e) => {
					e.issues.length && r.issues.push(...vl(n, e.issues)), r.value[u] = e.value;
				})) : (d.issues.length && r.issues.push(...vl(n, d.issues)), r.value[u] = d.value);
			}
			c && c.length > 0 && r.issues.push({
				code: "unrecognized_keys",
				input: a,
				inst: e,
				keys: c,
				continue: !0
			});
		}
		return o.length ? Promise.all(o).then(() => r) : r;
	};
}), Af = /*@__PURE__*/ U("$ZodEnum", (e, t) => {
	G.init(e, t);
	let n = jc(t.entries), r = new Set(n);
	e._zod.values = r, H(e, "pattern", (e) => {
		let t = jc(e.def.entries).filter((e) => el.has(typeof e));
		return RegExp(t.length ? `^(${t.map((e) => tl(e.toString())).join("|")})$` : "^[^\\s\\S]$");
	}), e._zod.parse = (t, i) => {
		let a = t.value;
		return r.has(a) || t.issues.push({
			code: "invalid_value",
			values: n,
			input: a,
			inst: e
		}), t;
	};
}), jf = /*@__PURE__*/ U("$ZodTransform", (e, t) => {
	G.init(e, t), e._zod.optin = "optional", Kl.memoizer?.guard(e), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new Gl(e.constructor.name);
		let i = t.transform(n.value, n);
		if (r.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((e) => (n.value = e, n));
		if (i instanceof Promise) throw new Wl();
		return n.value = i, n;
	};
});
function Mf(e, t) {
	return e.value = t.issues.length ? void 0 : t.value, e;
}
var Nf = /*@__PURE__*/ U("$ZodOptional", (e, t) => {
	G.init(e, t), H(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", H(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? /* @__PURE__ */ new Set([...t, void 0]) : void 0;
	}), H(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${Lc(t.source)})?$`) : void 0;
	}), e._zod.parse = (e, n) => {
		if (e.value === void 0) {
			if (t.innerType._zod.optin !== "defaulted") return e;
			let r = t.innerType._zod.run({
				value: e.value,
				issues: []
			}, n);
			return r instanceof Promise ? r.then((t) => Mf(e, t)) : Mf(e, r);
		}
		return t.innerType._zod.run(e, n);
	};
}), Pf = /*@__PURE__*/ U("$ZodExactOptional", (e, t) => {
	Nf.init(e, t), H(e, "values", (e) => e.def.innerType._zod.values), H(e, "pattern", (e) => e.def.innerType._zod.pattern), e._zod.parse = (e, n) => t.innerType._zod.run(e, n);
}), Ff = /*@__PURE__*/ U("$ZodNullable", (e, t) => {
	G.init(e, t), H(e, "optin", (e) => e.def.innerType._zod.optin), H(e, "optout", (e) => e.def.innerType._zod.optout), H(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${Lc(t.source)}|null)$`) : void 0;
	}), H(e, "values", (e) => e.def.innerType._zod.values ? /* @__PURE__ */ new Set([...e.def.innerType._zod.values, null]) : void 0), e._zod.parse = (e, n) => e.value === null ? e : t.innerType._zod.run(e, n);
}), If = /*@__PURE__*/ U("$ZodDefault", (e, t) => {
	G.init(e, t), e._zod.optin = "defaulted", H(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		if (e.value === void 0) return e.value = t.defaultValue, e;
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => Lf(e, t)) : Lf(r, t);
	};
});
function Lf(e, t) {
	return e.value === void 0 && (e.value = t.defaultValue), e;
}
var Rf = /*@__PURE__*/ U("$ZodPrefault", (e, t) => {
	G.init(e, t), e._zod.optin = "defaulted", H(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => (n.direction === "backward" || e.value === void 0 && (e.value = t.defaultValue), t.innerType._zod.run(e, n));
}), zf = /*@__PURE__*/ U("$ZodNonOptional", (e, t) => {
	G.init(e, t), H(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? new Set([...t].filter((e) => e !== void 0)) : void 0;
	}), e._zod.parse = (n, r) => {
		let i = t.innerType._zod.run(n, r);
		return i instanceof Promise ? i.then((t) => Bf(t, e)) : Bf(i, e);
	};
});
function Bf(e, t) {
	return !e.issues.length && e.value === void 0 && e.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: e.value,
		inst: t
	}), e;
}
function Vf(e, t, n, r) {
	return t.issues.length ? (e.value = n.catchValue({
		...t,
		value: e.value,
		error: { issues: t.issues.map((e) => Sl(e, r, ql())) },
		input: e.value
	}), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var Hf = /*@__PURE__*/ U("$ZodCatch", (e, t) => {
	G.init(e, t), H(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), H(e, "optout", (e) => e.def.innerType._zod.optout), H(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run({
			value: e.value,
			issues: []
		}, n);
		return r instanceof Promise ? r.then((r) => Vf(e, r, t, n)) : Vf(e, r, t, n);
	};
}), Uf = /*@__PURE__*/ U("$ZodPipe", (e, t) => {
	G.init(e, t), H(e, "values", (e) => e.def.in._zod.values), H(e, "optin", (e) => e.def.in._zod.optin), H(e, "optout", (e) => e.def.out._zod.optout), H(e, "propValues", (e) => e.def.in._zod.propValues), e._zod.parse = (e, n) => {
		if (n.direction === "backward") {
			let r = t.out._zod.run(e, n);
			return r instanceof Promise ? r.then((e) => Wf(e, t.in, n)) : Wf(r, t.in, n);
		}
		let r = t.in._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => Wf(e, t.out, n)) : Wf(r, t.out, n);
	};
});
function Wf(e, t, n) {
	return e.issues.some((e) => e.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
		value: e.value,
		issues: e.issues
	}, n);
}
var Gf = /*@__PURE__*/ U("$ZodReadonly", (e, t) => {
	G.init(e, t), H(e, "propValues", (e) => e.def.innerType._zod.propValues), H(e, "values", (e) => e.def.innerType._zod.values), H(e, "optin", (e) => e.def.innerType?._zod?.optin), H(e, "optout", (e) => e.def.innerType?._zod?.optout), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then(Kf) : Kf(r);
	};
});
function Kf(e) {
	return e.memo || (e.value = Object.freeze(e.value)), e;
}
var qf = /*@__PURE__*/ U("$ZodCustom", (e, t) => {
	W.init(e, t), G.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = (n) => {
		let r = n.value, i = t.fn(r);
		if (i instanceof Promise) return i.then((t) => Jf(t, n, r, e));
		Jf(i, n, r, e);
	};
});
function Jf(e, t, n, r) {
	if (!e) {
		let e = {
			code: "custom",
			input: n,
			inst: r,
			path: [...r._zod.def.path ?? []],
			continue: !r._zod.def.abort
		};
		r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(Dl(e));
	}
}
// node_modules/zod/v4/core/memoizer.js
var Yf = class extends Error {
	constructor() {
		super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
	}
}, Xf = "~memo", Zf = [];
function Qf(e) {
	return typeof e == "object" && !!e;
}
function $f(e) {
	return e.map((e) => e.path ? {
		...e,
		path: e.path.slice()
	} : { ...e });
}
var ep = /*@__PURE__*/ new WeakMap(), tp = 0, np = 1, rp = 2;
function ip(e, t, n) {
	let r = ep.get(e);
	if (r !== void 0) return r ? rp : tp;
	if (t.has(e)) return rp;
	t.add(e);
	let i = tp, a = (e) => {
		if (i !== rp && e?._zod) {
			let r = ip(e, t, n);
			r > i && (i = r);
		}
	}, o = (e, r) => {
		let i = tp;
		for (let a of Reflect.ownKeys(e)) {
			let o = Object.getOwnPropertyDescriptor(e, a);
			if (r && !o.enumerable) continue;
			let s = o.get ? np : o.value?._zod ? ip(o.value, t, n) : tp;
			s > i && (i = s);
		}
		return i;
	}, s = (e) => {
		e > i && (i = e);
	}, c = e._zod.def;
	switch (c.type) {
		case "object": {
			let e = Bc(c);
			s(e ? o(e, !0) : np), a(c.catchall);
			break;
		}
		case "array":
			a(c.element);
			break;
		case "tuple":
			for (let e of c.items) a(e);
			a(c.rest);
			break;
		case "record":
		case "map":
			a(c.keyType), a(c.valueType);
			break;
		case "set":
			a(c.valueType);
			break;
		case "union":
			for (let e of c.options) a(e);
			break;
		case "intersection":
			a(c.left), a(c.right);
			break;
		case "optional":
		case "nullable":
		case "default":
		case "prefault":
		case "catch":
		case "readonly":
		case "nonoptional":
		case "promise":
		case "success":
			a(c.innerType);
			break;
		case "pipe":
			a(c.in), a(c.out);
			break;
		case "function":
			a(c.input), a(c.output);
			break;
		case "lazy": {
			let r = c._cachedInner ?? (n ? e._zod.innerType : void 0);
			s(r ? ip(r, t, !1) : np);
			break;
		}
		case "template_literal":
		case "string":
		case "number":
		case "int":
		case "boolean":
		case "bigint":
		case "symbol":
		case "undefined":
		case "null":
		case "void":
		case "never":
		case "any":
		case "unknown":
		case "date":
		case "nan":
		case "enum":
		case "literal":
		case "file":
		case "transform":
		case "custom": break;
		default: for (let e in c) {
			let t = Object.getOwnPropertyDescriptor(c, e);
			if (!t || t.get) continue;
			let n = t.value;
			if (n && typeof n == "object") {
				if (n._zod) a(n);
				else if (Array.isArray(n)) for (let e of n) a(e);
			}
		}
	}
	return t.delete(e), ap(e, i);
}
function ap(e, t) {
	return t !== np && ep.set(e, t === rp), t;
}
function op(e, t) {
	let n = e.buckets.get(t);
	return n || (n = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, n)), n;
}
var sp, cp = [], lp = {
	alloc(e, t, n) {
		let r = sp;
		if (!r) return n;
		sp = void 0;
		let i = {
			value: n,
			issues: null
		};
		return r.set(t.value, i), cp.push(i), n;
	},
	guard(e) {
		var t;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, n = (e, n) => {
				if (n.direction !== "backward" && dp(n, e.value)) throw new Yf();
				return t(e, n);
			};
			e._zod.parse = n, e._zod.run === t && (e._zod.run = n);
		});
	},
	attach(e) {
		var t;
		let n, r = !1, i, a;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, o = (s, c) => {
				if (n === void 0) {
					let i = ip(e, /* @__PURE__ */ new Set(), !1);
					if (i === tp) return e._zod.parse = t, e._zod.run === o && (e._zod.run = t), t(s, c);
					i === rp || r ? n = !0 : r = !0;
				}
				let l = s.value;
				if (!Qf(l)) return t(s, c);
				let u = c[Xf];
				u || (u = {
					buckets: /* @__PURE__ */ new WeakMap(),
					backEdges: void 0
				}, c[Xf] = u);
				let d;
				i === c ? d = a : (d = op(u, e), i = c, a = d);
				let f = d.get(l);
				if (f) return s.value = f.value, f.issues ? f.issues.length && s.issues.push(...$f(f.issues)) : (s.memo = !0, u.backEdges ?? (u.backEdges = /* @__PURE__ */ new WeakSet()), u.backEdges.add(f.value)), s;
				sp = d;
				let p = cp.length, m = t(s, c);
				sp = void 0;
				let h = cp.length > p ? cp.pop() : void 0;
				return m instanceof Promise ? m.then((e) => (h && (h.issues = e.issues.length ? $f(e.issues) : Zf), e)) : (h && (h.issues = m.issues.length ? $f(m.issues) : Zf), m);
			};
			e._zod.parse = o, e._zod.run === t && (e._zod.run = o);
		});
	}
};
function up() {
	return lp;
}
function dp(e, t) {
	let n = e[Xf]?.backEdges;
	return n !== void 0 && Qf(t) && n.has(t);
}
// node_modules/zod/v4/locales/en.js
var fp = () => {
	let e = {
		string: {
			unit: "characters",
			verb: "to have"
		},
		file: {
			unit: "bytes",
			verb: "to have"
		},
		array: {
			unit: "items",
			verb: "to have"
		},
		set: {
			unit: "items",
			verb: "to have"
		},
		map: {
			unit: "entries",
			verb: "to have"
		}
	};
	function t(t) {
		return e[t] ?? null;
	}
	let n = {
		regex: "input",
		email: "email address",
		url: "URL",
		emoji: "emoji",
		uuid: "UUID",
		uuidv4: "UUIDv4",
		uuidv6: "UUIDv6",
		nanoid: "nanoid",
		guid: "GUID",
		cuid: "cuid",
		cuid2: "cuid2",
		ulid: "ULID",
		xid: "XID",
		ksuid: "KSUID",
		datetime: "ISO datetime",
		date: "ISO date",
		time: "ISO time",
		duration: "ISO duration",
		ipv4: "IPv4 address",
		ipv6: "IPv6 address",
		mac: "MAC address",
		cidrv4: "IPv4 range",
		cidrv6: "IPv6 range",
		base64: "base64-encoded string",
		base64url: "base64url-encoded string",
		json_string: "JSON string",
		e164: "E.164 number",
		currency_code: "currency code",
		credit_card: "credit card number",
		iban: "IBAN",
		jwt: "JWT",
		template_literal: "input"
	}, r = { nan: "NaN" };
	function i(e, t) {
		return e === "number" && typeof t == "number" && !Number.isFinite(t) ? String(t) : r[e] ?? e;
	}
	return (e) => {
		switch (e.code) {
			case "invalid_type": return `Invalid input: expected ${i(e.expected)}, received ${i(El(e.input), e.input)}`;
			case "invalid_value": return e.values.length === 1 ? `Invalid input: expected ${rl(e.values[0])}` : `Invalid option: expected one of ${Mc(e.values, "|")}`;
			case "too_big": {
				let n = e.exact ? "exactly " : e.inclusive ? "<=" : "<", r = t(e.origin);
				return r ? `Too big: expected ${e.origin ?? "value"} to have ${n}${e.maximum.toString()} ${r.unit ?? "elements"}` : `Too big: expected ${e.origin ?? "value"} to be ${n}${e.maximum.toString()}`;
			}
			case "too_small": {
				let n = e.exact ? "exactly " : e.inclusive ? ">=" : ">", r = t(e.origin);
				return r ? `Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}` : `Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`;
			}
			case "invalid_format": {
				let t = e;
				return t.format === "starts_with" ? `Invalid string: must start with "${t.prefix}"` : t.format === "ends_with" ? `Invalid string: must end with "${t.suffix}"` : t.format === "includes" ? `Invalid string: must include "${t.includes}"` : t.format === "regex" ? `Invalid string: must match pattern ${t.pattern}` : `Invalid ${n[t.format] ?? e.format}`;
			}
			case "not_multiple_of": return `Invalid number: must be a multiple of ${e.divisor}`;
			case "unrecognized_keys": return `Unrecognized key${e.keys.length > 1 ? "s" : ""}: ${Mc(e.keys, ", ")}`;
			case "invalid_key": return `Invalid key in ${e.origin}`;
			case "invalid_union": return e.options && Array.isArray(e.options) && e.options.length > 0 ? `Invalid discriminator value. Expected ${e.options.map((e) => `'${e}'`).join(" | ")}` : e.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
			case "invalid_element": return `Invalid value in ${e.origin}`;
			default: return "Invalid input";
		}
	};
};
function pp() {
	return { localeError: fp() };
}
// node_modules/zod/v4/core/registries.js
var mp, hp = class {
	constructor() {
		this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
	}
	add(e, ...t) {
		let n = t[0];
		return this._map.set(e, n), n && typeof n == "object" && "id" in n && this._idmap.set(n.id, e), this;
	}
	clear() {
		return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
	}
	remove(e) {
		let t = this._map.get(e);
		return t && typeof t == "object" && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this;
	}
	get(e) {
		let t = e._zod.parent;
		if (t) {
			let n = { ...this.get(t) ?? {} };
			delete n.id;
			let r = {
				...n,
				...this._map.get(e)
			};
			return Object.keys(r).length ? r : void 0;
		}
		return this._map.get(e);
	}
	has(e) {
		return this._map.has(e);
	}
};
function gp() {
	return new hp();
}
(mp = globalThis).__zod_globalRegistry ?? (mp.__zod_globalRegistry = gp());
var _p = globalThis.__zod_globalRegistry;
// node_modules/zod/v4/core/api.js
function vp(e) {
	return e.checks &&= [...e.checks], e;
}
// @__NO_SIDE_EFFECTS__
function yp(e, t) {
	return new e(vp({
		type: "string",
		...V(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function bp(e, t) {
	return new e({
		type: "string",
		format: "email",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function xp(e, t) {
	return new e({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Sp(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Cp(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v4",
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function wp(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v6",
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Tp(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v7",
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ep(e, t) {
	return new e({
		type: "string",
		format: "url",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Dp(e, t) {
	return new e({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Op(e, t) {
	return new e({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function kp(e, t) {
	return new e({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ap(e, t) {
	return new e({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function jp(e, t) {
	return new e({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Mp(e, t) {
	return new e({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Np(e, t) {
	return new e({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Pp(e, t) {
	return new e({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Fp(e, t) {
	return new e({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ip(e, t) {
	return new e({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Lp(e, t) {
	return new e({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Rp(e, t) {
	return new e({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function zp(e, t) {
	return new e({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Bp(e, t) {
	return new e({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Vp(e, t) {
	return new e({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: !1,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Hp(e, t) {
	return new e({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: !1,
		local: !1,
		precision: null,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Up(e, t) {
	return new e({
		type: "string",
		format: "date",
		check: "string_format",
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Wp(e, t) {
	return new e({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Gp(e, t) {
	return new e({
		type: "string",
		format: "duration",
		check: "string_format",
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Kp(e, t) {
	return new e(vp({
		type: "number",
		checks: [],
		...V(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function qp(e, t) {
	return new e({
		type: "number",
		check: "number_format",
		abort: !1,
		format: "safeint",
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Jp(e, t) {
	return new e({
		type: "boolean",
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Yp(e) {
	return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function Xp(e, t) {
	return new e({
		type: "never",
		...V(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Zp(e, t) {
	return new rd({
		check: "less_than",
		...V(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function Qp(e, t) {
	return new rd({
		check: "less_than",
		...V(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function $p(e, t) {
	return new id({
		check: "greater_than",
		...V(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function em(e, t) {
	return new id({
		check: "greater_than",
		...V(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function tm(e, t) {
	return new ad({
		check: "multiple_of",
		...V(t),
		value: e
	});
}
// @__NO_SIDE_EFFECTS__
function nm(e, t) {
	return new sd({
		check: "max_length",
		...V(t),
		maximum: e
	});
}
// @__NO_SIDE_EFFECTS__
function rm(e, t) {
	return new cd({
		check: "min_length",
		...V(t),
		minimum: e
	});
}
// @__NO_SIDE_EFFECTS__
function im(e, t) {
	return new ld({
		check: "length_equals",
		...V(t),
		length: e
	});
}
// @__NO_SIDE_EFFECTS__
function am(e, t) {
	return new dd({
		check: "string_format",
		format: "regex",
		...V(t),
		pattern: e
	});
}
// @__NO_SIDE_EFFECTS__
function om(e) {
	return new fd({
		check: "string_format",
		format: "lowercase",
		...V(e)
	});
}
// @__NO_SIDE_EFFECTS__
function sm(e) {
	return new pd({
		check: "string_format",
		format: "uppercase",
		...V(e)
	});
}
// @__NO_SIDE_EFFECTS__
function cm(e, t) {
	return new md({
		check: "string_format",
		format: "includes",
		...V(t),
		includes: e
	});
}
// @__NO_SIDE_EFFECTS__
function lm(e, t) {
	return new hd({
		check: "string_format",
		format: "starts_with",
		...V(t),
		prefix: e
	});
}
// @__NO_SIDE_EFFECTS__
function um(e, t) {
	return new gd({
		check: "string_format",
		format: "ends_with",
		...V(t),
		suffix: e
	});
}
// @__NO_SIDE_EFFECTS__
function dm(e) {
	return new _d({
		check: "overwrite",
		tx: e
	});
}
// @__NO_SIDE_EFFECTS__
function fm(e) {
	return /* @__PURE__ */ dm((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function pm() {
	return /* @__PURE__ */ dm((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function mm() {
	return /* @__PURE__ */ dm((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function hm() {
	return /* @__PURE__ */ dm((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function gm() {
	return /* @__PURE__ */ dm((e) => Jc(e));
}
// @__NO_SIDE_EFFECTS__
function _m(e, t, n) {
	return new e({
		type: "array",
		element: t,
		...V(n)
	});
}
// @__NO_SIDE_EFFECTS__
function vm(e, t, n) {
	return new e({
		type: "custom",
		check: "custom",
		fn: t,
		...V(n)
	});
}
// @__NO_SIDE_EFFECTS__
function ym(e, t) {
	let n = /* @__PURE__ */ bm((t) => (t.addIssue = (e) => {
		if (typeof e == "string") t.issues.push(Dl(e, t.value, n._zod.def));
		else {
			let r = e;
			r.fatal && (r.continue = !1), r.code ??= "custom", "input" in r || (r.input = t.value), r.inst ??= n, r.continue ??= !n._zod.def.abort, t.issues.push(Dl(r));
		}
	}, e(t.value, t)), t);
	return n;
}
// @__NO_SIDE_EFFECTS__
function bm(e, t) {
	let n = new W({
		check: "custom",
		...V(t)
	});
	return n._zod.check = e, n;
}
// node_modules/zod/v4/core/to-json-schema.js
function xm(e, ...t) {
	for (let n of t) for (let t of Reflect.ownKeys(n)) Object.prototype.propertyIsEnumerable.call(n, t) && zc(e, t, n[t]);
	return e;
}
function Sm(e) {
	let t = e?.target ?? "draft-2020-12";
	return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
		processors: e.processors ?? {},
		metadataRegistry: e?.metadata ?? _p,
		target: t,
		unrepresentable: e?.unrepresentable ?? "throw",
		override: e?.override ?? (() => {}),
		io: e?.io ?? "output",
		counter: 0,
		seen: /* @__PURE__ */ new Map(),
		sharedDefsExtractedFor: void 0,
		sharedEmitDoneFor: void 0,
		cycles: e?.cycles ?? "ref",
		reused: e?.reused ?? "inline",
		intersections: [],
		deferred: [],
		external: e?.external ?? void 0
	};
}
function Cm(e, t, n, r, i) {
	let a = typeof t.unrepresentable == "function" ? t.unrepresentable({
		zodSchema: e,
		path: r.path,
		message: i
	}) : t.unrepresentable;
	if (a === "any") return !1;
	if (a === void 0 || a === "throw") throw Error(i);
	return Object.assign(n, a), !0;
}
function q(e, t, n = {
	path: [],
	schemaPath: []
}) {
	var r;
	let i = e._zod.def, a = t.seen.get(e);
	if (a) return a.count++, n.schemaPath.includes(e) && (a.cycle = n.path), a.schema;
	let o = {
		schema: {},
		count: 1,
		cycle: void 0,
		path: n.path
	};
	t.seen.set(e, o), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
	let s = e._zod.toJSONSchema?.();
	if (s) o.schema = s;
	else {
		let r = {
			...n,
			schemaPath: [...n.schemaPath, e],
			path: n.path
		};
		if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
		else {
			let n = o.schema, a = t.processors[i.type];
			if (!a) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
			a(e, t, n, r);
		}
		let a = e._zod.parent;
		a && (o.ref ||= a, q(a, t, r), t.seen.get(a).isParent = !0);
	}
	let c = t.metadataRegistry.get(e);
	return c && xm(o.schema, c), t.io === "input" && J(e) && (delete o.schema.examples, delete o.schema.default), t.io === "input" && "_prefault" in o.schema && ((r = o.schema).default ?? (r.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema;
}
function wm(e) {
	return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function Tm(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	if (e.external && e.sharedDefsExtractedFor === e.external) return;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.seen.entries()) {
		let n = e.metadataRegistry.get(t[0])?.id;
		if (n) {
			let e = r.get(n);
			if (e && e !== t[0]) throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
			r.set(n, t[0]);
		}
	}
	let i = (t) => {
		let r = e.target === "draft-2020-12" ? "$defs" : "definitions";
		if (e.external) {
			let n = e.external.registry.get(t[0])?.id, i = e.external.uri ?? ((e) => e);
			if (n) return { ref: i(n) };
			let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
			return t[1].defId = a, {
				defId: a,
				ref: `${i("__shared")}#/${r}/${wm(a)}`
			};
		}
		let i = `#/${r}/`;
		if (t[1] === n && !t[1].schema.id) return { ref: "#" };
		let a = t[1].schema.id ?? `__schema${e.counter++}`;
		return {
			defId: a,
			ref: i + wm(a)
		};
	}, a = (e) => {
		if (e[1].schema.$ref) return;
		let t = e[1], { ref: n, defId: r } = i(e);
		t.def = { ...t.schema }, r && (t.defId = r);
		let a = t.schema;
		for (let e in a) delete a[e];
		a.$ref = n;
	};
	if (e.cycles === "throw") for (let t of e.seen.entries()) {
		let e = t[1];
		if (e.cycle) throw Error(`Cycle detected: #/${e.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
	}
	for (let n of e.seen.entries()) {
		let r = n[1];
		if (t === n[0]) a(n);
		else {
			if (e.external) {
				let r = e.external.registry.get(n[0])?.id;
				if (t !== n[0] && r) {
					a(n);
					continue;
				}
			}
			(e.metadataRegistry.get(n[0])?.id || r.cycle || r.count > 1 && e.reused === "ref") && a(n);
		}
	}
	e.external && (e.sharedDefsExtractedFor = e.external);
}
function Em(e) {
	let t = e.anyOf;
	if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
	let n = [];
	for (let e of t) {
		if (!e || typeof e != "object") return;
		Em(e);
		let t = Object.keys(e);
		if (t.length !== 1 || t[0] !== "type") return;
		let r = e.type;
		for (let e of Array.isArray(r) ? r : [r]) {
			if (typeof e != "string") return;
			n.includes(e) || n.push(e);
		}
	}
	delete e.anyOf, e.type = n.length === 1 ? n[0] : n;
}
var Dm = /* @__PURE__ */ new Set([
	"type",
	"properties",
	"required",
	"additionalProperties"
]), Om = ["oneOf", "anyOf"];
function km(e) {
	let t = e.additionalProperties;
	return t === void 0 || t === !1 || typeof t != "object" || !t ? null : Object.keys(t).length ? t : null;
}
function Am(e) {
	let t = [];
	for (let n of e) {
		if (typeof n != "object" || n.type !== "object") return null;
		for (let e in n) if (!Dm.has(e)) return null;
		t.push(n);
	}
	let n = {}, r = /* @__PURE__ */ new Set();
	for (let e of t) {
		for (let r in e.properties) {
			if (Object.prototype.hasOwnProperty.call(n, r)) continue;
			let e = [];
			for (let n of t) {
				let t = n.properties?.[r] ?? km(n);
				t != null && (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
			}
			zc(n, r, e.length === 1 ? e[0] : Am(e) ?? { allOf: e });
		}
		for (let t of e.required ?? []) r.add(t);
	}
	let i = {
		type: "object",
		properties: n
	};
	if (r.size && (i.required = [...r]), t.every((e) => e.additionalProperties === !1)) i.additionalProperties = !1;
	else {
		let e = [];
		for (let n of t) {
			let t = km(n);
			t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
		}
		e.length === 1 ? i.additionalProperties = e[0] : e.length > 1 && (i.additionalProperties = { allOf: e });
	}
	return i;
}
function jm(e) {
	let t = e.allOf;
	if (!Array.isArray(t) || t.length < 2) return;
	for (let t of Dm) if (t in e) return;
	let n = t.filter((e) => Om.some((t) => Array.isArray(e[t]))), r = null;
	if (!n.length) r = Am(t);
	else {
		let e = n[0], i = Om.find((t) => Array.isArray(e[t]));
		if (Object.keys(e).length !== 1) return;
		let a = t.filter((t) => t !== e), o = e[i].map((e) => Am([...a, e]));
		if (o.some((e) => !e)) return;
		r = { [i]: o };
	}
	r && (delete e.allOf, xm(e, r));
}
function Mm(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	let r = (t) => {
		let n = e.seen.get(t);
		if (n.ref === null) return;
		let i = n.def ?? n.schema, a = { ...i }, o = n.ref;
		if (n.ref = null, o) {
			r(o);
			let n = e.seen.get(o), s = n.schema;
			if (s.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (i.allOf = i.allOf ?? [], i.allOf.push(s)) : xm(i, s), xm(i, a), t._zod.parent === o) for (let e in i) e !== "$ref" && e !== "allOf" && (e in a || delete i[e]);
			if (s.$ref && n.def) for (let e in i) e !== "$ref" && e !== "allOf" && e in n.def && JSON.stringify(i[e]) === JSON.stringify(n.def[e]) && delete i[e];
		}
		let s = t._zod.parent;
		if (s && s !== o) {
			r(s);
			let t = e.seen.get(s);
			if (t?.schema.$ref && (i.$ref = t.schema.$ref, t.def)) for (let e in i) e !== "$ref" && e !== "allOf" && e in t.def && JSON.stringify(i[e]) === JSON.stringify(t.def[e]) && delete i[e];
		}
		e.override({
			zodSchema: t,
			jsonSchema: i,
			path: n.path ?? []
		});
	};
	if (!e.external || e.sharedEmitDoneFor !== e.external) {
		for (let t of [...e.seen.entries()].reverse()) r(t[0]);
		if (e.target !== "openapi-3.0") for (let t of e.seen.entries()) Em(t[1].def ?? t[1].schema);
		for (let t of e.deferred) t();
		if (e.intersections.length) {
			let t = /* @__PURE__ */ new Map();
			for (let n of e.seen.values()) for (let e of [n.schema, n.def]) {
				let n = e?.allOf;
				if (!Array.isArray(n)) continue;
				let r = t.get(n);
				r ? r.push(e) : t.set(n, [e]);
			}
			for (let n of e.intersections) for (let e of t.get(n) ?? []) jm(e);
		}
	}
	let i = {};
	if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
		let n = e.external.registry.get(t)?.id;
		if (!n) throw Error("Schema is missing an `id` property");
		i.$id = e.external.uri(n);
	}
	xm(i, n.defId ? n.schema : n.def ?? n.schema);
	let a = e.metadataRegistry.get(t)?.id;
	a !== void 0 && i.id === a && delete i.id;
	let o = e.external?.defs ?? {};
	if (!e.external || e.sharedEmitDoneFor !== e.external) for (let t of e.seen.entries()) {
		let e = t[1];
		e.def && e.defId && (e.def.id === e.defId && delete e.def.id, zc(o, e.defId, e.def));
	}
	e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(o).length > 0 && (e.target === "draft-2020-12" ? i.$defs = o : i.definitions = o);
	try {
		let n = JSON.parse(JSON.stringify(i));
		return Object.defineProperty(n, "~standard", {
			value: {
				...t["~standard"],
				jsonSchema: {
					input: Pm(t, "input", e.processors),
					output: Pm(t, "output", e.processors)
				}
			},
			enumerable: !1,
			writable: !1
		}), n;
	} catch {
		throw Error("Error converting schema to JSON.");
	}
}
function J(e, t) {
	let n = t ?? { seen: /* @__PURE__ */ new Set() };
	if (n.seen.has(e)) return !1;
	n.seen.add(e);
	let r = e._zod.def;
	if (r.type === "transform") return !0;
	if (r.type === "array") return J(r.element, n);
	if (r.type === "set") return J(r.valueType, n);
	if (r.type === "lazy") return J(r.getter(), n);
	if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault" || r.type === "catch") return J(r.innerType, n);
	if (r.type === "intersection") return J(r.left, n) || J(r.right, n);
	if (r.type === "record" || r.type === "map") return J(r.keyType, n) || J(r.valueType, n);
	if (r.type === "pipe") return e._zod.traits.has("$ZodCodec") ? !0 : J(r.in, n) || J(r.out, n);
	if (r.type === "object") {
		for (let e in r.shape) if (J(r.shape[e], n)) return !0;
		return !1;
	}
	if (r.type === "union") {
		for (let e of r.options) if (J(e, n)) return !0;
		return !1;
	}
	if (r.type === "tuple") {
		for (let e of r.items) if (J(e, n)) return !0;
		return !!(r.rest && J(r.rest, n));
	}
	return !1;
}
var Nm = (e, t = {}) => (n) => {
	let r = Sm({
		...n,
		processors: t
	});
	return q(e, r), Tm(r, e), Mm(r, e);
}, Pm = (e, t, n = {}) => (r) => {
	let { libraryOptions: i, target: a } = r ?? {}, o = Sm({
		...i ?? {},
		target: a,
		io: t,
		processors: n
	});
	return q(e, o), Tm(o, e), Mm(o, e);
}, Fm = (e, t, n) => {
	(e[t] === void 0 || n > e[t]) && (e[t] = n);
}, Im = (e, t, n) => {
	(e[t] === void 0 || n < e[t]) && (e[t] = n);
}, Lm = (e, t) => {
	Fm(e, "minimum", t), Im(e, "maximum", t);
}, Rm = (e, t) => {
	e.multipleOf ??= [], e.multipleOf.includes(t) || e.multipleOf.push(t);
}, zm = (e, t) => {
	e.patterns ??= /* @__PURE__ */ new Set(), e.patterns.add(t);
}, Bm = (e, t) => {
	e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t];
}, Vm = (e, t) => {
	e.format = t, t.includes("int") && (e.isInt = !0);
}, Hm = (e, t) => Fm(e, "minimum", t.minimum), Um = (e, t) => Im(e, "maximum", t.maximum), Wm = (e) => (t, n) => {
	Vm(t, n.format);
	let [r, i] = e[n.format];
	Fm(t, "minimum", r), Im(t, "maximum", i);
}, Gm = {
	greater_than: (e, t) => Fm(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
	less_than: (e, t) => Im(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
	multiple_of: (e, t) => Rm(e, t.value),
	number_format: Wm(al),
	bigint_format: Wm(ol),
	min_length: Hm,
	max_length: Um,
	length_equals: (e, t) => Lm(e, t.length),
	min_size: Hm,
	max_size: Um,
	size_equals: (e, t) => Lm(e, t.size),
	string_format: (e, t) => {
		Vm(e, t.format), t.pattern && zm(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
	},
	mime_type: (e, t) => Bm(e, t.mime)
};
function Km(e) {
	let t = {}, n = e._zod.def, r = e._zod.traits.has("$ZodCheck") ? [e, ...n.checks ?? []] : n.checks ?? [];
	for (let e of r) Gm[e._zod.def.check]?.(t, e._zod.def);
	let i = e._zod.bag;
	i.minimum !== void 0 && Fm(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && Fm(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && Im(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && Im(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && Rm(t, i.multipleOf), i.format !== void 0 && (t.format ??= i.format, i.format.includes("int") && (t.isInt = !0)), i.mime && Bm(t, i.mime);
	for (let e of i.patterns ?? []) zm(t, e);
	return t;
}
var qm = {
	guid: "uuid",
	url: "uri",
	datetime: "date-time",
	json_string: "json-string",
	regex: ""
}, Jm = /* @__PURE__ */ new Map([[ef, zu], [nf, Bu]]), Ym = (e) => Jm.get(e) ?? e, Xm = (e, t, n, r) => {
	let i = n;
	i.type = "string";
	let { minimum: a, maximum: o, format: s, patterns: c, contentEncoding: l, laxFormat: u } = Km(e);
	if (typeof a == "number" && (i.minLength = a), typeof o == "number" && (i.maxLength = o), s && (i.format = qm[s] ?? s, i.format === "" && delete i.format, (s === "time" || u) && delete i.format), l && (i.contentEncoding = l), c && c.size > 0) {
		let e = [...c].map(Ym);
		e.length === 1 ? i.pattern = e[0].source : e.length > 1 && (i.allOf = [...e.map((e) => ({
			...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
			pattern: e.source
		}))]);
	}
}, Zm = (e, t, n, r) => {
	let i = n, { minimum: a, maximum: o, multipleOf: s, exclusiveMaximum: c, exclusiveMinimum: l, isInt: u } = Km(e);
	i.type = u ? "integer" : "number";
	let d = typeof l == "number" && l >= (a ?? -Infinity), f = typeof c == "number" && c <= (o ?? Infinity), p = t.target === "draft-04" || t.target === "openapi-3.0";
	if (d ? p ? (i.minimum = l, i.exclusiveMinimum = !0) : i.exclusiveMinimum = l : typeof a == "number" && (i.minimum = a), f ? p ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof o == "number" && (i.maximum = o), s) {
		let n = /* @__PURE__ */ new Set();
		for (let a of s) Number.isFinite(a) && a !== 0 ? n.add(Math.abs(a)) : Cm(e, t, i, r, `A multipleOf divisor of ${a} cannot be represented in JSON Schema`);
		let [a, ...o] = n;
		a !== void 0 && (i.multipleOf = a), o.length && (i.allOf = [...i.allOf ?? [], ...o.map((e) => ({ multipleOf: e }))]);
	}
}, Qm = (e, t, n, r) => {
	n.type = "boolean";
}, $m = (e, t, n, r) => {
	n.not = {};
}, eh = (e, t, n, r) => {
	let i = e._zod.def, a = jc(i.entries);
	a.length === 0 ? n.not = {} : (a.every((e) => typeof e == "number") && (n.type = "number"), a.every((e) => typeof e == "string") && (n.type = "string"), n.enum = a);
}, th = (e, t, n, r) => {
	Cm(e, t, n, r, "Custom types cannot be represented in JSON Schema");
}, nh = (e, t, n, r) => {
	Cm(e, t, n, r, "Transforms cannot be represented in JSON Schema");
}, rh = (e, t, n, r) => {
	let i = n, a = e._zod.def, { minimum: o, maximum: s } = Km(e);
	typeof o == "number" && (i.minItems = o), typeof s == "number" && (i.maxItems = s), i.type = "array", i.items = q(a.element, t, {
		...r,
		path: [...r.path, "items"]
	});
};
function ih(e) {
	let t = e._zod.def;
	return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? ih(t.out) : t.type === "catch" ? ih(t.innerType) : e._zod.optin;
}
var ah = (e, t, n, r) => {
	let i = n, a = e._zod.def, o = a.shape;
	if (Object.getOwnPropertySymbols(o).length && Cm(e, t, i, r, "Symbol keys cannot be represented in JSON Schema")) return;
	i.type = "object", i.properties = {};
	for (let e in o) zc(i.properties, e, q(o[e], t, {
		...r,
		path: [
			...r.path,
			"properties",
			e
		]
	}));
	let s = [];
	for (let e of Object.keys(o)) {
		let n = a.shape[e];
		(t.io === "input" ? ih(n) === void 0 : n._zod.optout === void 0) && s.push(e);
	}
	s.length > 0 && (i.required = s), a.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : a.catchall ? a.catchall && (i.additionalProperties = q(a.catchall, t, {
		...r,
		path: [...r.path, "additionalProperties"]
	})) : t.io === "output" && (i.additionalProperties = !1);
}, oh = (e, t, n, r) => {
	let i = e._zod.def, a = i.inclusive === !1, o = i.options.map((e, n) => q(e, t, {
		...r,
		path: [
			...r.path,
			a ? "oneOf" : "anyOf",
			n
		]
	}));
	a ? n.oneOf = o : n.anyOf = o;
}, sh = (e, t, n, r) => {
	let i = e._zod.def, a = q(i.left, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			0
		]
	}), o = q(i.right, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			1
		]
	}), s = (e) => "allOf" in e && Object.keys(e).length === 1, c = [...s(a) ? a.allOf : [a], ...s(o) ? o.allOf : [o]];
	n.allOf = c, t.intersections.push(c);
};
function ch(e, t, n) {
	if (t.$ref) {
		if (n.has(t)) return t;
		n.add(t);
		let r = e.get(t)?.def;
		if (!r) return t;
		let i = ch(e, r, n);
		return i === r ? t : i;
	}
	for (let r of ["anyOf", "oneOf"]) {
		let i = t[r];
		if (!Array.isArray(i)) continue;
		let a = i.map((t) => ch(e, t, n));
		a.some((e, t) => e !== i[t]) && (t = {
			...t,
			[r]: a
		});
	}
	let r = Array.isArray(t.type) ? t.type : [t.type], i = !r.includes("string") && r.some((e) => e === "number" || e === "integer"), a = t.enum ?? (t.const === void 0 ? void 0 : [t.const]);
	if (!i && !a?.some((e) => typeof e == "number")) return t;
	let { minimum: o, maximum: s, exclusiveMinimum: c, exclusiveMaximum: l, multipleOf: u, format: d, id: f, ...p } = t;
	return p.enum ? p.enum = p.enum.map((e) => typeof e == "number" ? String(e) : e) : typeof p.const == "number" && (p.const = String(p.const)), i && (p.type = "string", a || (p.pattern = (r.includes("number") ? Zu : Xu).source)), p;
}
var lh = /* @__PURE__ */ new WeakMap();
function uh(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
	let n = /* @__PURE__ */ new Map();
	for (let r of lh.get(e) ?? []) {
		let i = e.seen.get(r), a = (i?.def ?? i?.schema)?.propertyNames;
		if (!a || a === !0 || n.has(a)) continue;
		let o = ch(t, a, /* @__PURE__ */ new Set());
		o !== a && n.set(a, o);
	}
	if (n.size) for (let t of e.seen.values()) for (let e of [t.schema, t.def]) {
		let t = e && n.get(e.propertyNames);
		t && (e.propertyNames = t);
	}
}
var dh = (e, t, n, r) => {
	let i = n, a = e._zod.def;
	i.type = "object";
	let o = a.keyType, s = Km(o).patterns;
	if (a.mode === "loose" && s && s.size > 0) {
		let e = q(a.valueType, t, {
			...r,
			path: [
				...r.path,
				"patternProperties",
				"*"
			]
		});
		i.patternProperties = {};
		for (let t of s) zc(i.patternProperties, Ym(t).source, e);
	} else {
		if (t.target === "draft-07" || t.target === "draft-2020-12") {
			i.propertyNames = q(a.keyType, t, {
				...r,
				path: [...r.path, "propertyNames"]
			});
			let n = lh.get(t);
			n || (n = [], lh.set(t, n), t.deferred.push(() => uh(t))), n.push(e);
		}
		i.additionalProperties = q(a.valueType, t, {
			...r,
			path: [...r.path, "additionalProperties"]
		});
	}
	let c = o._zod.values, l = t.io === "input" && ih(a.valueType) !== void 0;
	if (c && !a.partial && !l) {
		let e = [...c].filter((e) => typeof e == "string" || typeof e == "number");
		e.length > 0 && (i.required = e.map(String));
	}
}, fh = (e, t, n, r) => {
	let i = e._zod.def, a = q(i.innerType, t, r), o = t.seen.get(e);
	t.target === "openapi-3.0" ? (o.ref = i.innerType, n.nullable = !0) : n.anyOf = [a, { type: "null" }];
}, ph = (e, t, n, r) => {
	let i = e._zod.def;
	q(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, mh = Symbol();
function hh(e, t, n, r, i) {
	let a = !1, o = JSON.stringify(e, (e, t) => typeof t == "bigint" ? (a = !0, null) : t);
	return a ? (Cm(t, n, r, i, "BigInt defaults cannot be represented in JSON Schema"), mh) : JSON.parse(o);
}
var gh = (e, t, n, r) => {
	let i = e._zod.def;
	q(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o = hh(i.defaultValue, e, t, n, r);
	o !== mh && (n.default = o);
}, _h = (e, t, n, r) => {
	let i = e._zod.def;
	q(i.innerType, t, r);
	let a = t.seen.get(e);
	if (a.ref = i.innerType, t.io !== "input") return;
	let o = hh(i.defaultValue, e, t, n, r);
	o !== mh && (n._prefault = o);
}, vh = (e, t, n, r) => {
	let i = e._zod.def;
	q(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o;
	try {
		o = i.catchValue(void 0);
	} catch {
		Cm(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
		return;
	}
	n.default = o;
}, yh = (e, t, n, r) => {
	let i = e._zod.def, a = i.in._zod.traits.has("$ZodTransform"), o = t.io === "input" ? a ? i.out : i.in : i.out;
	q(o, t, r);
	let s = t.seen.get(e);
	s.ref = o;
}, bh = (e, t, n, r) => {
	let i = e._zod.def;
	q(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType, n.readOnly = !0;
}, xh = (e, t, n, r) => {
	let i = e._zod.def;
	q(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, Sh = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function Ch(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = n(this);
			return Object.defineProperty(this, t, {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, t, {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	});
}
var wh = /*@__PURE__*/ U("ZodError", (e, t) => {
	$l.init(e, t), e.name = "ZodError";
	let n = Object.getPrototypeOf(e);
	Sh.has(n) || (Sh.add(n), Ch(n, "format", (e) => (t) => nu(e, t)), Ch(n, "flatten", (e) => (t) => tu(e, t)), Ch(n, "addIssue", (e) => (t) => {
		e.issues.push(t), e.message = JSON.stringify(e.issues, Nc, 2);
	}), Ch(n, "addIssues", (e) => (t) => {
		e.issues.push(...t), e.message = JSON.stringify(e.issues, Nc, 2);
	}), Object.defineProperty(n, "isEmpty", {
		configurable: !0,
		enumerable: !1,
		get() {
			return this.issues.length === 0;
		}
	}));
}, void 0, { Parent: Error }), Th = /* @__PURE__ */ iu(wh), Eh = /* @__PURE__ */ au(wh), Dh = /* @__PURE__ */ ou(wh), Oh = /* @__PURE__ */ cu(wh), kh = /* @__PURE__ */ mu(wh), Ah = /* @__PURE__ */ hu(wh), jh = /* @__PURE__ */ gu(wh), Mh = /* @__PURE__ */ _u(wh), Nh = /* @__PURE__ */ vu(wh), Ph = /* @__PURE__ */ yu(wh), Fh = /* @__PURE__ */ bu(wh), Ih = /* @__PURE__ */ xu(wh);
// node_modules/zod/v4/classic/schemas.js
function Lh() {
	Kl.localeError || ql(pp());
}
function Rh() {
	Kl.memoizer || ql({ memoizer: up() });
}
var Y = /*@__PURE__*/ U("ZodType", (e, t) => (Lh(), G.init(e, t), e.def = t, e.type = t.type, e), {
	check(...e) {
		let t = this.def;
		return this.clone(Kc(t, { checks: [...t.checks ?? [], ...e.map((e) => typeof e == "function" ? { _zod: {
			check: e,
			def: { check: "custom" },
			onattach: []
		} } : e)] }), { parent: !0 });
	},
	with(...e) {
		return this.check(...e);
	},
	clone(e, t) {
		return nl(this, e, t);
	},
	brand() {
		return this;
	},
	register(e, t) {
		return e.add(this, t), this;
	},
	refine(e, t) {
		return this.check($g(e, t));
	},
	superRefine(e, t) {
		return this.check(e_(e, t));
	},
	overwrite(e) {
		return this.check(/* @__PURE__ */ dm(e));
	},
	optional() {
		return Fg(this);
	},
	exactOptional() {
		return Lg(this);
	},
	nullable() {
		return zg(this);
	},
	nullish() {
		return Fg(zg(this));
	},
	nonoptional(e) {
		return Gg(this, e);
	},
	array() {
		return xg(this);
	},
	or(e) {
		return Tg([this, e]);
	},
	and(e) {
		return Dg(this, e);
	},
	transform(e) {
		return Yg(this, Ng(e));
	},
	default(e) {
		return Vg(this, e);
	},
	prefault(e) {
		return Ug(this, e);
	},
	catch(e) {
		return qg(this, e);
	},
	pipe(e) {
		return Yg(this, e);
	},
	readonly() {
		return Zg(this);
	},
	describe(e) {
		let t = this.clone();
		return _p.add(t, { description: e }), t;
	},
	meta(...e) {
		if (e.length === 0) return _p.get(this);
		let t = this.clone();
		return _p.add(t, e[0]), t;
	},
	isOptional() {
		return this.safeParse(void 0).success;
	},
	isNullable() {
		return this.safeParse(null).success;
	},
	apply(e, ...t) {
		return t.length === 0 ? e(this) : e(this, ...t);
	},
	get "~standard"() {
		return Al(this, "~standard", {
			...Sd(this),
			jsonSchema: {
				input: Pm(this, "input"),
				output: Pm(this, "output")
			}
		});
	},
	set "~standard"(e) {
		kl(this, "~standard", e);
	},
	parse: function e(t, n) {
		return Th(this, t, n, { callee: e });
	},
	parseAsync: async function e(t, n) {
		return await Eh(this, t, n, { callee: e });
	},
	safeParse(e, t) {
		return Dh(this, e, t);
	},
	async safeParseAsync(e, t) {
		return Oh(this, e, t);
	},
	get spa() {
		return this?.safeParseAsync;
	},
	set spa(e) {
		kl(this, "spa", e);
	},
	validate(e, t) {
		return du(this, e, t);
	},
	validateAsync(e, t) {
		return pu(this, e, t);
	},
	encode: function e(t, n) {
		return kh(this, t, n, { callee: e });
	},
	decode: function e(t, n) {
		return Ah(this, t, n, { callee: e });
	},
	encodeAsync: async function e(t, n) {
		return await jh(this, t, n, { callee: e });
	},
	decodeAsync: async function e(t, n) {
		return await Mh(this, t, n, { callee: e });
	},
	safeEncode(e, t) {
		return Nh(this, e, t);
	},
	safeDecode(e, t) {
		return Ph(this, e, t);
	},
	async safeEncodeAsync(e, t) {
		return Fh(this, e, t);
	},
	async safeDecodeAsync(e, t) {
		return Ih(this, e, t);
	},
	toJSONSchema(e) {
		return Nm(this, {})(e);
	},
	get description() {
		return _p.get(this)?.description;
	},
	get _def() {
		return this._zod.def;
	}
}), zh = /*@__PURE__*/ U("_ZodString", (e, t) => {
	Cd.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => Xm(e, t, n, r);
}, /*@__PURE__*/ jl({
	format: (e) => Km(e).format ?? null,
	minLength: (e) => Km(e).minimum ?? null,
	maxLength: (e) => Km(e).maximum ?? null
}, {
	regex(...e) {
		return this.check(/* @__PURE__ */ am(...e));
	},
	includes(...e) {
		return this.check(/* @__PURE__ */ cm(...e));
	},
	startsWith(...e) {
		return this.check(/* @__PURE__ */ lm(...e));
	},
	endsWith(...e) {
		return this.check(/* @__PURE__ */ um(...e));
	},
	min(...e) {
		return this.check(/* @__PURE__ */ rm(...e));
	},
	max(...e) {
		return this.check(/* @__PURE__ */ nm(...e));
	},
	length(...e) {
		return this.check(/* @__PURE__ */ im(...e));
	},
	nonempty(...e) {
		return this.check(/* @__PURE__ */ rm(1, ...e));
	},
	lowercase(e) {
		return this.check(/* @__PURE__ */ om(e));
	},
	uppercase(e) {
		return this.check(/* @__PURE__ */ sm(e));
	},
	trim() {
		return this.check(/* @__PURE__ */ pm());
	},
	normalize(...e) {
		return this.check(/* @__PURE__ */ fm(...e));
	},
	toLowerCase() {
		return this.check(/* @__PURE__ */ mm());
	},
	toUpperCase() {
		return this.check(/* @__PURE__ */ hm());
	},
	slugify() {
		return this.check(/* @__PURE__ */ gm());
	}
})), Bh = /*@__PURE__*/ U("ZodString", (e, t) => {
	Cd.init(e, t), zh.init(e, t);
}, {
	email(e) {
		return this.check(/* @__PURE__ */ bp(Gh, e));
	},
	url(e) {
		return this.check(/* @__PURE__ */ Ep(Jh, e));
	},
	jwt(e) {
		return this.check(/* @__PURE__ */ Vp(lg, e));
	},
	emoji(e) {
		return this.check(/* @__PURE__ */ Dp(Yh, e));
	},
	guid(e) {
		return this.check(/* @__PURE__ */ xp(Kh, e));
	},
	uuid(e) {
		return this.check(/* @__PURE__ */ Sp(qh, e));
	},
	uuidv4(e) {
		return this.check(/* @__PURE__ */ Cp(qh, e));
	},
	uuidv6(e) {
		return this.check(/* @__PURE__ */ wp(qh, e));
	},
	uuidv7(e) {
		return this.check(/* @__PURE__ */ Tp(qh, e));
	},
	nanoid(e) {
		return this.check(/* @__PURE__ */ Op(Xh, e));
	},
	cuid(e) {
		return this.check(/* @__PURE__ */ kp(Zh, e));
	},
	cuid2(e) {
		return this.check(/* @__PURE__ */ Ap(Qh, e));
	},
	ulid(e) {
		return this.check(/* @__PURE__ */ jp($h, e));
	},
	base64(e) {
		return this.check(/* @__PURE__ */ Rp(og, e));
	},
	base64url(e) {
		return this.check(/* @__PURE__ */ zp(sg, e));
	},
	xid(e) {
		return this.check(/* @__PURE__ */ Mp(eg, e));
	},
	ksuid(e) {
		return this.check(/* @__PURE__ */ Np(tg, e));
	},
	ipv4(e) {
		return this.check(/* @__PURE__ */ Pp(ng, e));
	},
	ipv6(e) {
		return this.check(/* @__PURE__ */ Fp(rg, e));
	},
	cidrv4(e) {
		return this.check(/* @__PURE__ */ Ip(ig, e));
	},
	cidrv6(e) {
		return this.check(/* @__PURE__ */ Lp(ag, e));
	},
	e164(e) {
		return this.check(/* @__PURE__ */ Bp(cg, e));
	},
	datetime(e) {
		return this.check(/* @__PURE__ */ Hp(Vh, e));
	},
	date(e) {
		return this.check(/* @__PURE__ */ Up(Hh, e));
	},
	time(e) {
		return this.check(/* @__PURE__ */ Wp(Uh, e));
	},
	duration(e) {
		return this.check(/* @__PURE__ */ Gp(Wh, e));
	}
});
function X(e) {
	return /* @__PURE__ */ yp(Bh, e);
}
var Z = /*@__PURE__*/ U("ZodStringFormat", (e, t) => {
	K.init(e, t), zh.init(e, t);
}), Vh = /*@__PURE__*/ U("ZodISODateTime", (e, t) => {
	Hd.init(e, t), Z.init(e, t);
}), Hh = /*@__PURE__*/ U("ZodISODate", (e, t) => {
	Ud.init(e, t), Z.init(e, t);
}), Uh = /*@__PURE__*/ U("ZodISOTime", (e, t) => {
	Wd.init(e, t), Z.init(e, t);
}), Wh = /*@__PURE__*/ U("ZodISODuration", (e, t) => {
	Gd.init(e, t), Z.init(e, t);
}), Gh = /*@__PURE__*/ U("ZodEmail", (e, t) => {
	Ed.init(e, t), Z.init(e, t);
}), Kh = /*@__PURE__*/ U("ZodGUID", (e, t) => {
	wd.init(e, t), Z.init(e, t);
}), qh = /*@__PURE__*/ U("ZodUUID", (e, t) => {
	Td.init(e, t), Z.init(e, t);
}), Jh = /*@__PURE__*/ U("ZodURL", (e, t) => {
	Pd.init(e, t), Z.init(e, t);
}), Yh = /*@__PURE__*/ U("ZodEmoji", (e, t) => {
	Fd.init(e, t), Z.init(e, t);
}), Xh = /*@__PURE__*/ U("ZodNanoID", (e, t) => {
	Id.init(e, t), Z.init(e, t);
}), Zh = /*@__PURE__*/ U("ZodCUID", (e, t) => {
	Ld.init(e, t), Z.init(e, t);
}), Qh = /*@__PURE__*/ U("ZodCUID2", (e, t) => {
	Rd.init(e, t), Z.init(e, t);
}), $h = /*@__PURE__*/ U("ZodULID", (e, t) => {
	zd.init(e, t), Z.init(e, t);
}), eg = /*@__PURE__*/ U("ZodXID", (e, t) => {
	Bd.init(e, t), Z.init(e, t);
}), tg = /*@__PURE__*/ U("ZodKSUID", (e, t) => {
	Vd.init(e, t), Z.init(e, t);
}), ng = /*@__PURE__*/ U("ZodIPv4", (e, t) => {
	Kd.init(e, t), Z.init(e, t);
}), rg = /*@__PURE__*/ U("ZodIPv6", (e, t) => {
	Yd.init(e, t), Z.init(e, t);
}), ig = /*@__PURE__*/ U("ZodCIDRv4", (e, t) => {
	Xd.init(e, t), Z.init(e, t);
}), ag = /*@__PURE__*/ U("ZodCIDRv6", (e, t) => {
	Qd.init(e, t), Z.init(e, t);
}), og = /*@__PURE__*/ U("ZodBase64", (e, t) => {
	tf.init(e, t), Z.init(e, t);
}), sg = /*@__PURE__*/ U("ZodBase64URL", (e, t) => {
	af.init(e, t), Z.init(e, t);
}), cg = /*@__PURE__*/ U("ZodE164", (e, t) => {
	of.init(e, t), Z.init(e, t);
}), lg = /*@__PURE__*/ U("ZodJWT", (e, t) => {
	cf.init(e, t), Z.init(e, t);
}), ug = /*@__PURE__*/ U("ZodNumber", (e, t) => {
	lf.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => Zm(e, t, n, r), e.isFinite = !0;
}, /*@__PURE__*/ jl({
	minValue: (e) => {
		let { minimum: t, exclusiveMinimum: n } = Km(e);
		return Math.max(t ?? -Infinity, n ?? -Infinity);
	},
	maxValue: (e) => {
		let { maximum: t, exclusiveMaximum: n } = Km(e);
		return Math.min(t ?? Infinity, n ?? Infinity);
	},
	isInt: (e) => {
		let { isInt: t, multipleOf: n } = Km(e);
		return !!t || !!n?.some(Number.isSafeInteger);
	},
	format: (e) => Km(e).format ?? null
}, {
	gt(e, t) {
		return this.check(/* @__PURE__ */ $p(e, t));
	},
	gte(e, t) {
		return this.check(/* @__PURE__ */ em(e, t));
	},
	min(e, t) {
		return this.check(/* @__PURE__ */ em(e, t));
	},
	lt(e, t) {
		return this.check(/* @__PURE__ */ Zp(e, t));
	},
	lte(e, t) {
		return this.check(/* @__PURE__ */ Qp(e, t));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ Qp(e, t));
	},
	int(e) {
		return this.check(pg(e));
	},
	safe(e) {
		return this.check(pg(e));
	},
	positive(e) {
		return this.check(/* @__PURE__ */ $p(0, e));
	},
	nonnegative(e) {
		return this.check(/* @__PURE__ */ em(0, e));
	},
	negative(e) {
		return this.check(/* @__PURE__ */ Zp(0, e));
	},
	nonpositive(e) {
		return this.check(/* @__PURE__ */ Qp(0, e));
	},
	multipleOf(e, t) {
		return this.check(/* @__PURE__ */ tm(e, t));
	},
	step(e, t) {
		return this.check(/* @__PURE__ */ tm(e, t));
	},
	finite() {
		return this;
	}
}));
function dg(e) {
	return /* @__PURE__ */ Kp(ug, e);
}
var fg = /*@__PURE__*/ U("ZodNumberFormat", (e, t) => {
	uf.init(e, t), ug.init(e, t);
});
function pg(e) {
	return /* @__PURE__ */ qp(fg, e);
}
var mg = /*@__PURE__*/ U("ZodBoolean", (e, t) => {
	df.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => Qm(e, t, n, r);
});
function hg(e) {
	return /* @__PURE__ */ Jp(mg, e);
}
var gg = /*@__PURE__*/ U("ZodUnknown", (e, t) => {
	ff.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (e, t, n) => void 0;
});
function _g() {
	return /* @__PURE__ */ Yp(gg);
}
var vg = /*@__PURE__*/ U("ZodNever", (e, t) => {
	pf.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => $m(e, t, n, r);
});
function yg(e) {
	return /* @__PURE__ */ Xp(vg, e);
}
var bg = /*@__PURE__*/ U("ZodArray", (e, t) => {
	Rh(), _f.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => rh(e, t, n, r), e.element = t.element;
}, {
	min(e, t) {
		return this.check(/* @__PURE__ */ rm(e, t));
	},
	nonempty(e) {
		return this.check(/* @__PURE__ */ rm(1, e));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ nm(e, t));
	},
	length(e, t) {
		return this.check(/* @__PURE__ */ im(e, t));
	},
	unwrap() {
		return this.element;
	}
});
function xg(e, t) {
	return /* @__PURE__ */ _m(bg, e, t);
}
var Sg = /*@__PURE__*/ U("ZodObject", (e, t) => {
	Rh(), Cf.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => ah(e, t, n, r), Ll(e, "shape", (e) => e._zod.def.shape, !1);
}, {
	keyof() {
		return jg(Object.keys(this._zod.def.shape));
	},
	catchall(e) {
		return this.clone(Kc(this._zod.def, { catchall: e }));
	},
	passthrough() {
		return this.clone(Kc(this._zod.def, { catchall: _g() }));
	},
	loose() {
		return this.clone(Kc(this._zod.def, { catchall: _g() }));
	},
	strict() {
		return this.clone(Kc(this._zod.def, { catchall: yg() }));
	},
	strip() {
		return this.clone(Kc(this._zod.def, { catchall: void 0 }));
	},
	extend(e) {
		return ul(this, e);
	},
	safeExtend(e) {
		return fl(this, e);
	},
	merge(e) {
		return pl(this, e);
	},
	pick(e) {
		return sl(this, e);
	},
	omit(e) {
		return ll(this, e);
	},
	partial(...e) {
		return ml(Pg, this, e[0]);
	},
	exactPartial(...e) {
		return ml(Ig, this, e[0], "exactPartial");
	},
	required(...e) {
		return hl(Wg, this, e[0]);
	}
});
function Cg(e, t) {
	return new Sg({
		type: "object",
		shape: e,
		catchall: yg(),
		...V(t)
	});
}
var wg = /*@__PURE__*/ U("ZodUnion", (e, t) => {
	Tf.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => oh(e, t, n, r), e.options = t.options;
});
function Tg(e, t) {
	return new wg({
		type: "union",
		options: e,
		...V(t)
	});
}
var Eg = /*@__PURE__*/ U("ZodIntersection", (e, t) => {
	Ef.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => sh(e, t, n, r);
});
function Dg(e, t) {
	return new Eg({
		type: "intersection",
		left: e,
		right: t
	});
}
var Og = /*@__PURE__*/ U("ZodRecord", (e, t) => {
	Rh(), kf.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => dh(e, t, n, r), e.keyType = t.keyType, e.valueType = t.valueType;
});
function kg(e, t, n) {
	return new Og({
		type: "record",
		keyType: e,
		valueType: t,
		...V(n),
		partial: !0
	});
}
var Ag = /*@__PURE__*/ U("ZodEnum", (e, t) => {
	Af.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => eh(e, t, n, r), e.enum = t.entries, e.options = [...e._zod.values];
	let n = new Set(Object.keys(t.entries));
	e.extract = (e, r) => {
		let i = {};
		for (let r of e) if (n.has(r)) i[r] = t.entries[r];
		else throw Error(`Key ${r} not found in enum`);
		return new Ag({
			...t,
			checks: [],
			...V(r),
			entries: i
		});
	}, e.exclude = (e, r) => {
		let i = { ...t.entries };
		for (let t of e) if (n.has(t)) delete i[t];
		else throw Error(`Key ${t} not found in enum`);
		return new Ag({
			...t,
			checks: [],
			...V(r),
			entries: i
		});
	};
});
function jg(e, t) {
	return new Ag({
		type: "enum",
		entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
		...V(t)
	});
}
var Mg = /*@__PURE__*/ U("ZodTransform", (e, t) => {
	Rh(), jf.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => nh(e, t, n, r), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new Gl(e.constructor.name);
		n.addIssue = (r) => {
			if (typeof r == "string") n.issues.push(Dl(r, n.value, t));
			else {
				let t = r;
				t.fatal && (t.continue = !1), t.code ??= "custom", "input" in t || (t.input = n.value), t.inst ??= e, n.issues.push(Dl(t));
			}
		};
		let i = t.transform(n.value, n);
		return i instanceof Promise ? i.then((e) => (n.value = e, n)) : (n.value = i, n);
	};
});
function Ng(e) {
	return new Mg({
		type: "transform",
		transform: e
	});
}
var Pg = /*@__PURE__*/ U("ZodOptional", (e, t) => {
	Nf.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => xh(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Fg(e) {
	return new Pg({
		type: "optional",
		innerType: e
	});
}
var Ig = /*@__PURE__*/ U("ZodExactOptional", (e, t) => {
	Pf.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => xh(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Lg(e) {
	return new Ig({
		type: "optional",
		innerType: e
	});
}
var Rg = /*@__PURE__*/ U("ZodNullable", (e, t) => {
	Ff.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => fh(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function zg(e) {
	return new Rg({
		type: "nullable",
		innerType: e
	});
}
var Bg = /*@__PURE__*/ U("ZodDefault", (e, t) => {
	If.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => gh(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Vg(e, t) {
	return new Bg({
		type: "default",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : $c(t);
		}
	});
}
var Hg = /*@__PURE__*/ U("ZodPrefault", (e, t) => {
	Rf.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => _h(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Ug(e, t) {
	return new Hg({
		type: "prefault",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : $c(t);
		}
	});
}
var Wg = /*@__PURE__*/ U("ZodNonOptional", (e, t) => {
	zf.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => ph(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Gg(e, t) {
	return new Wg({
		type: "nonoptional",
		innerType: e,
		...V(t)
	});
}
var Kg = /*@__PURE__*/ U("ZodCatch", (e, t) => {
	Hf.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => vh(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function qg(e, t) {
	return new Kg({
		type: "catch",
		innerType: e,
		catchValue: typeof t == "function" ? t : zl(t)
	});
}
var Jg = /*@__PURE__*/ U("ZodPipe", (e, t) => {
	Uf.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => yh(e, t, n, r), e.in = t.in, e.out = t.out;
});
function Yg(e, t) {
	return new Jg({
		type: "pipe",
		in: e,
		out: t
	});
}
var Xg = /*@__PURE__*/ U("ZodReadonly", (e, t) => {
	Gf.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => bh(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Zg(e) {
	return new Xg({
		type: "readonly",
		innerType: e
	});
}
var Qg = /*@__PURE__*/ U("ZodCustom", (e, t) => {
	qf.init(e, t), Y.init(e, t), e._zod.processJSONSchema = (t, n, r) => th(e, t, n, r);
});
function $g(e, t = {}) {
	return /* @__PURE__ */ vm(Qg, e, t);
}
function e_(e, t) {
	return /* @__PURE__ */ ym(e, t);
}
// src/config/BelastungsplanConfig.ts
var Q = {
	North: "N",
	South: "S",
	East: "O",
	West: "W",
	Northwest: "NW",
	Northeast: "NO",
	Southwest: "SW",
	Southeast: "SO"
}, t_ = /* @__PURE__ */ function(e) {
	return e.Incoming = "EIN", e.Outgoing = "AUS", e;
}({}), n_ = ["EIN", "AUS"], { West: r_, East: i_, North: a_, South: o_, Northwest: s_, Southeast: c_, Northeast: l_, Southwest: u_ } = Q, d_ = {
	1: [r_, i_],
	2: [a_, o_],
	3: [r_, i_],
	4: [a_, o_],
	5: [s_, c_],
	6: [l_, u_],
	7: [s_, c_],
	8: [l_, u_]
}, f_ = Tg([X(), Cg({
	text: X().optional(),
	bold: hg().optional(),
	color: X().optional()
})]), p_ = Tg([dg().nonnegative(), Cg({
	text: dg().nonnegative().optional(),
	bold: hg().optional(),
	color: X().optional()
})]), m_ = Cg({
	above: f_.optional(),
	middle: f_.optional(),
	below: f_.optional()
}), h_ = Cg({
	zaehlstelle: f_.optional(),
	stadtbezirk: f_.optional(),
	datum: f_.optional()
}), g_ = Cg({
	zeitraum: f_.optional(),
	zaehlwert: f_.optional(),
	verkehrsart: f_.optional()
}), __ = Cg({
	metadata: h_.default({}),
	legend: g_.default({}),
	showNorthArrow: hg().default(!0),
	size: X().default("100%")
}), v_ = Cg({
	visible: hg().default(!0),
	color: X().optional(),
	streetName: m_.optional()
}), y_ = v_.extend({ active: hg().default(!0) }), b_ = __.extend({
	centerColor: X().optional(),
	armColor: X().optional()
}), x_ = b_.extend({
	showNorthArrow: hg().default(!1),
	centerColor: X().default("#1565C0"),
	armColor: X().default("#1565C0"),
	inactiveArmColor: X().default("#EEEEEE"),
	activeMovementColor: X().default("#D50000"),
	inactiveMovementColor: X().default("#9E9E9E")
}), S_ = Cg({ visible: hg().default(!0) }), C_ = S_.extend({
	active: hg().default(!0),
	color: X().optional()
}), w_ = T_(({ compassDirection: e, direction: t }) => `${e}_${t}`);
function T_(e) {
	return (t, n) => {
		for (let r of E_(t.movements, e)) n.addIssue({
			code: "custom",
			message: "Doppelte Bewegungsrichtung für diesen Knotenarm",
			path: ["movements", r]
		});
	};
}
function* E_(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let [r, i] of e.entries()) {
		let e = t(i);
		n.has(e) ? yield r : n.add(e);
	}
}
// src/fjs/api/FjsClickableBelastungsplanProps.ts
function D_(e) {
	let [t, n] = d_[e], r = C_.extend({
		compassDirection: jg(d_[e]),
		direction: jg(t_)
	});
	return y_.extend({ movements: xg(r).prefault([
		{
			compassDirection: t,
			direction: t_.Incoming
		},
		{
			compassDirection: t,
			direction: t_.Outgoing
		},
		{
			compassDirection: n,
			direction: t_.Incoming
		},
		{
			compassDirection: n,
			direction: t_.Outgoing
		}
	]) }).superRefine(w_);
}
var O_ = x_.extend({
	arm1: D_(1).prefault({}),
	arm2: D_(2).prefault({}),
	arm3: D_(3).prefault({}),
	arm4: D_(4).prefault({}),
	arm5: D_(5).prefault({}),
	arm6: D_(6).prefault({}),
	arm7: D_(7).prefault({}),
	arm8: D_(8).prefault({})
}), k_ = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg xmlns=\"http://www.w3.org/2000/svg\"\n     width=\"400mm\"\n     height=\"400mm\"\n     viewBox=\"0 0 1400 1400\">\n\n    <style>\n        @import url(\"../../assets/style.css\");\n    </style>\n\n\n    <g id=\"knotenarm1\">\n\n        <path\n                id=\"knotenarm1_surface\"\n                d=\"M 664.99999,665 V 185.409 L 699.99947,140 734.99999,185.4058 V 665 Z\"\n                class=\"road-surface\"/>\n\n        <g id=\"knotenarm1_inner_number\">\n            <circle\n                    id=\"knotenarm1_inner_number_circle\"\n                    cx=\"700\"\n                    cy=\"614.25\"\n                    r=\"11.951238\"\n                    class=\"arm-number-circle\"/>\n\n            <text\n                    id=\"knotenarm1_inner_number_text\"\n                    x=\"700\"\n                    y=\"614.25\"\n                    class=\"arm-number-text\">1</text>\n        </g>\n\n        <text\n                id=\"knotenarm1_outer_number\"\n                x=\"700\"\n                y=\"200\"\n                class=\"outer-number\">1\n        </text>\n\n\n        <!-- Änderung gegenüber der ursprünglichen SVG, da der mittlere Straßenname durch y = 700 genau\n          mittig gesetzt wird, zustäzlich text-anchor = middle -->\n\n        <text id=\"knotenarm1_street_above\"\n              x=\"-438.68\" y=\"686\"\n              class=\"street-name\"\n              transform=\"rotate(-90)\">Ich bin ein langer Straßenname\n        </text>\n\n        <text id=\"knotenarm1_street_middle\"\n              x=\"-438.68\" y=\"700\"\n              class=\"street-name\"\n              transform=\"rotate(-90)\">Ich bin ein langer Straßenname\n        </text>\n\n        <text id=\"knotenarm1_street_below\"\n              x=\"-438.68\" y=\"714\"\n              class=\"street-name\"\n              transform=\"rotate(-90)\">Ich bin ein langer Straßenname\n        </text>\n\n\n        <text\n                id=\"knotenarm1_sum\"\n                x=\"-30.963991\"\n                y=\"708.34723\"\n                class=\"sum-text\"\n                transform=\"rotate(-90)\">123456\n        </text>\n\n        <path\n                id=\"arrow_knotenarm1_W_EIN\"\n                d=\"m 606.25,185.409 v 175.00052 h 8 L 600.25072,395.409 586.25,360.40952 h 8 V 185.409 Z\"\n                class=\"movement-arrow\"/>\n\n        <path\n                id=\"arrow_knotenarm1_W_AUS\"\n                d=\"M 627.50029,395.409 V 220.40855 H 619.5 L 633.49931,185.409 647.5,220.40855 h -7.99962 V 395.409 Z\"\n                class=\"movement-arrow\"/>\n\n        <text\n                id=\"arrow_knotenarm1_W_EIN_count\"\n                x=\"-31.834871\"\n                y=\"606.43726\"\n                class=\"count-text\"\n                transform=\"rotate(-90)\">123456\n        </text>\n\n        <text\n                id=\"arrow_knotenarm1_W_AUS_count\"\n                x=\"-31.834871\"\n                y=\"639.68726\"\n                class=\"count-text\"\n                transform=\"rotate(-90)\">123456\n        </text>\n\n        <text\n                id=\"arrows_knotenarm1_W_sum\"\n                x=\"-30.963991\"\n                y=\"671.1947\"\n                class=\"sum-text\"\n                transform=\"rotate(-90)\">123456\n        </text>\n        <rect\n                id=\"arrows_knotenarm1_W_sum_line\"\n                x=\"644.2975\"\n                y=\"31.9655\"\n                class=\"sum-line\"/>\n\n\n        <path\n                id=\"arrow_knotenarm1_O_EIN\"\n                d=\"m 772.49999,185.409 v 175.00052 h 8 L 766.50071,395.409 752.49999,360.40952 h 8 V 185.409 Z\"\n                class=\"movement-arrow\"/>\n\n        <path\n                id=\"arrow_knotenarm1_O_AUS\"\n                d=\"M 793.75028,395.409 V 220.40855 h -8.00029 l 13.99931,-34.99955 14.00069,34.99955 h -7.99962 V 395.409 Z\"\n                class=\"movement-arrow\"/>\n\n        <text\n                id=\"arrow_knotenarm1_O_EIN_count\"\n                x=\"-31.834871\"\n                y=\"772.68726\"\n                class=\"count-text\"\n                transform=\"rotate(-90)\">123456\n        </text>\n\n        <text\n                id=\"arrow_knotenarm1_O_AUS_count\"\n                x=\"-31.834871\"\n                y=\"805.93726\"\n                class=\"count-text\"\n                transform=\"rotate(-90)\">123456\n        </text>\n\n        <text\n                id=\"arrows_knotenarm1_O_sum\"\n                x=\"-30.963991\"\n                y=\"837.4447\"\n                class=\"sum-text\"\n                transform=\"rotate(-90)\">123456\n        </text>\n\n        <rect\n                id=\"arrows_knotenarm1_O_sum_line\"\n                x=\"810.54749\"\n                y=\"31.9655\"\n                class=\"sum-line\"/>\n\n\n    </g>\n\n    <g id=\"knotenarm3\">\n\n        <path\n                id=\"knotenarm3_surface\"\n                d=\"M 734.99999,734.99999 V 1214.591 L 700.00051,1260 664.99999,1214.5942 V 734.99999 Z\"\n                class=\"road-surface\"/>\n\n        <g id=\"knotenarm3_inner_number\">\n            <circle\n                    id=\"knotenarm3_inner_number_circle\"\n                    cx=\"700\"\n                    cy=\"785.75\"\n                    r=\"11.951238\"\n                    class=\"arm-number-circle\"/>\n\n            <text\n                    id=\"knotenarm3_inner_number_text\"\n                    x=\"700\"\n                    y=\"785.75\"\n                    class=\"arm-number-text\"\n                    text-anchor=\"middle\"\n                    dominant-baseline=\"central\">3</text>\n        </g>\n\n        <text\n                id=\"knotenarm3_outer_number\"\n                x=\"700\"\n                y=\"1200\"\n                class=\"outer-number\">3\n        </text>\n\n        <text id=\"knotenarm3_street_above\"\n              x=\"-961.32\" y=\"686\"\n              class=\"street-name street-name-rtl\"\n              transform=\"rotate(-90)\">Ich bin ein langer Straßenname\n        </text>\n\n        <text id=\"knotenarm3_street_middle\"\n              x=\"-961.32\" y=\"700\"\n              class=\"street-name street-name-rtl\"\n              transform=\"rotate(-90)\">Ich bin ein langer Straßenname\n        </text>\n\n        <text id=\"knotenarm3_street_below\"\n              x=\"-961.32\" y=\"714\"\n              class=\"street-name street-name-rtl\"\n              transform=\"rotate(-90)\">Ich bin ein langer Straßenname\n        </text>\n\n\n        <text\n                id=\"knotenarm3_sum\"\n                x=\"-1276.4985\"\n                y=\"708.34723\"\n                class=\"sum-text\"\n                transform=\"rotate(-90)\">123456\n        </text>\n\n        <path\n                id=\"arrow_knotenarm3_W_EIN\"\n                d=\"M 627.50029,1214.591 V 1039.5905 H 619.5 l 13.99931,-34.9995 14.00069,34.9995 h -7.99962 v 175.0005 z\"\n                class=\"movement-arrow\"/>\n\n        <path\n                id=\"arrow_knotenarm3_W_AUS\"\n                d=\"m 606.25,1004.591 v 175.0005 h 8 L 600.25072,1214.591 586.25,1179.5915 h 8 V 1004.591 Z\"\n                class=\"movement-arrow\"/>\n\n        <text\n                id=\"arrow_knotenarm3_W_EIN_count\"\n                x=\"-1276.2108\"\n                y=\"639.68726\"\n                class=\"count-text\"\n                transform=\"rotate(-90)\">100000\n        </text>\n\n        <text\n                id=\"arrow_knotenarm3_W_AUS_count\"\n                x=\"-1276.2108\"\n                y=\"606.43726\"\n                class=\"count-text\"\n                transform=\"rotate(-90)\">123456\n        </text>\n\n        <text\n                id=\"arrows_knotenarm3_W_sum\"\n                x=\"-1276.4985\"\n                y=\"671.1947\"\n                class=\"sum-text\"\n                transform=\"rotate(-90)\">123456\n        </text>\n\n        <rect\n                id=\"arrows_knotenarm3_W_sum_line\"\n                x=\"644.2975\"\n                y=\"1277.5\"\n                class=\"sum-line\"/>\n\n        <path\n                id=\"arrow_knotenarm3_O_EIN\"\n                d=\"m 793.75028,1214.591 v -175.0005 h -8.00029 l 13.99931,-34.9995 14.00069,34.9995 h -7.99962 v 175.0005 z\"\n                class=\"movement-arrow\"/>\n\n        <path\n                id=\"arrow_knotenarm3_O_AUS\"\n                d=\"m 772.49999,1004.591 v 175.0005 h 8 l -13.99928,34.9995 -14.00072,-34.9995 h 8 V 1004.591 Z\"\n                class=\"movement-arrow\"/>\n\n        <text\n                id=\"arrow_knotenarm3_O_EIN_count\"\n                x=\"-1276.2108\"\n                y=\"805.93726\"\n                class=\"count-text\"\n                transform=\"rotate(-90)\">123456\n        </text>\n\n        <text\n                id=\"arrow_knotenarm3_O_AUS_count\"\n                x=\"-1276.2108\"\n                y=\"772.68726\"\n                class=\"count-text\"\n                transform=\"rotate(-90)\">123456\n        </text>\n\n        <text\n                id=\"arrows_knotenarm3_O_sum\"\n                x=\"-1276.4985\"\n                y=\"837.4447\"\n                class=\"sum-text\"\n                transform=\"rotate(-90)\">123456\n        </text>\n\n        <rect\n                id=\"arrows_knotenarm3_O_sum_line\"\n                x=\"810.54749\"\n                y=\"1277.5\"\n                class=\"sum-line\"/>\n    </g>\n    <path\n            id=\"polygon\"\n            d=\"m -26.249921,-63.372798 h 52.499847 l 37.122739,37.123055 V 26.249789 L 26.249926,63.372843 h -52.499847 l -37.12274,-37.123054 v -52.499532 z\"\n            transform=\"translate(700 700)\"\n            class=\"road-surface\"/>\n</svg>\n", A_ = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8
], j_ = {
	1: {
		source: 1,
		rotation: 0,
		sides: {
			[Q.West]: Q.West,
			[Q.East]: Q.East
		}
	},
	2: {
		source: 1,
		rotation: 90,
		sides: {
			[Q.West]: Q.North,
			[Q.East]: Q.South
		}
	},
	3: {
		source: 3,
		rotation: 0,
		sides: {
			[Q.West]: Q.West,
			[Q.East]: Q.East
		}
	},
	4: {
		source: 3,
		rotation: 90,
		sides: {
			[Q.West]: Q.North,
			[Q.East]: Q.South
		}
	},
	5: {
		source: 1,
		rotation: 45,
		sides: {
			[Q.West]: Q.Northwest,
			[Q.East]: Q.Southeast
		}
	},
	6: {
		source: 1,
		rotation: 135,
		sides: {
			[Q.West]: Q.Northeast,
			[Q.East]: Q.Southwest
		}
	},
	7: {
		source: 3,
		rotation: 45,
		sides: {
			[Q.West]: Q.Northwest,
			[Q.East]: Q.Southeast
		}
	},
	8: {
		source: 3,
		rotation: 135,
		sides: {
			[Q.West]: Q.Northeast,
			[Q.East]: Q.Southwest
		}
	}
};
function M_(e, t) {
	return t === j_[e].sides[Q.West] ? Q.West : Q.East;
}
// src/knotenarm/config/KnotenarmSvgId.ts
var N_ = Object.keys(yc), $ = {
	center: "polygon",
	armGroup: (e) => `knotenarm${e}`,
	armSurface: (e) => `knotenarm${e}_surface`,
	armInnerNumber: (e) => `knotenarm${e}_inner_number`,
	armInnerNumberText: (e) => `knotenarm${e}_inner_number_text`,
	armInnerNumberCircle: (e) => `knotenarm${e}_inner_number_circle`,
	armOuterNumber: (e) => `knotenarm${e}_outer_number`,
	armSumValue: (e) => `knotenarm${e}_sum`,
	armSumLine: (e) => `knotenarm${e}_sum_line`,
	streetName: (e, t) => `knotenarm${e}_${yc[t]}`
};
function P_(e) {
	let { source: t } = j_[e.number], n = [{
		sourceId: $.armSurface(t),
		targetId: $.armSurface(e.number)
	}];
	for (let r of N_) e.streetName?.[r] !== void 0 && n.push({
		sourceId: $.streetName(t, r),
		targetId: $.streetName(e.number, r)
	});
	return n;
}
var F_ = {
	...$,
	staticIds: [$.center],
	elements(e) {
		let { source: t } = j_[e.number];
		return [...P_(e), {
			sourceId: this.armInnerNumber(t),
			targetId: this.armInnerNumber(e.number),
			children: [{
				sourceId: this.armInnerNumberCircle(t),
				targetId: this.armInnerNumberCircle(e.number)
			}, {
				sourceId: this.armInnerNumberText(t),
				targetId: this.armInnerNumberText(e.number)
			}]
		}];
	}
}, I_ = {
	...$,
	staticIds: [$.center],
	elements(e) {
		let { source: t } = j_[e.number];
		return [...P_(e), {
			sourceId: this.armOuterNumber(t),
			targetId: this.armOuterNumber(e.number)
		}];
	}
}, L_ = {
	...F_,
	movement: (e, t, n) => `arrow_knotenarm${e}_${t}_${n}`,
	movementValue: (e, t, n) => `arrow_knotenarm${e}_${t}_${n}_count`,
	sideSumValue: (e, t) => `arrows_knotenarm${e}_${t}_sum`,
	sideSumLine: (e, t) => `arrows_knotenarm${e}_${t}_sum_line`,
	elements(e) {
		let { source: t, sides: n } = j_[e.number], r = F_.elements(e);
		for (let n of e.movements) {
			let i = M_(e.number, n.compassDirection);
			r.push({
				sourceId: this.movement(t, i, n.direction),
				targetId: this.movement(e.number, n.compassDirection, n.direction)
			}), n.trafficCount !== void 0 && r.push({
				sourceId: this.movementValue(t, i, n.direction),
				targetId: this.movementValue(e.number, n.compassDirection, n.direction)
			});
		}
		e.totalTrafficCount !== void 0 && r.push({
			sourceId: this.armSumValue(t),
			targetId: this.armSumValue(e.number)
		});
		let i = e.trafficCountsBySide ?? {};
		for (let a of [n.W, n.O]) {
			if (i[a] === void 0) continue;
			let n = M_(e.number, a);
			r.push({
				sourceId: this.sideSumValue(t, n),
				targetId: this.sideSumValue(e.number, a)
			}), r.push({
				sourceId: this.sideSumLine(t, n),
				targetId: this.sideSumLine(e.number, a)
			});
		}
		return r;
	}
}, R_ = {
	...I_,
	movement: L_.movement,
	elements(e) {
		let { source: t } = j_[e.number], n = I_.elements(e);
		for (let r of e.movements) {
			let i = M_(e.number, r.compassDirection);
			n.push({
				sourceId: this.movement(t, i, r.direction),
				targetId: this.movement(e.number, r.compassDirection, r.direction)
			});
		}
		return n;
	}
}, z_ = class {
	svg;
	constructor(e) {
		this.svg = e;
	}
	render(e, t) {
		let n = e.number;
		this.svg.visible($.armGroup(n), e.visible), this.svg.color($.armSurface(n), e.color ?? t), this.svg.text($.armInnerNumberText(n), n), this.svg.text($.armOuterNumber(n), n);
		for (let t of N_) xc(this.svg, $.streetName(n, t), e.streetName?.[t]);
	}
	renderCenter(e) {
		this.svg.color($.center, e);
	}
}, B_ = class {
	svg;
	armRenderer;
	constructor(e) {
		this.svg = e, this.armRenderer = new z_(e);
	}
	render(e, t) {
		this.armRenderer.renderCenter(e.centerColor);
		for (let n of t) {
			this.armRenderer.render(n, n.active ? e.armColor : e.inactiveArmColor);
			for (let t of n.movements) {
				let r = R_.movement(n.number, t.compassDirection, t.direction), i = n.active && t.active;
				this.svg.visible(r, t.visible), this.svg.color(r, t.color ?? (i ? e.activeMovementColor : e.inactiveMovementColor));
			}
		}
	}
}, V_ = class {
	templates = /* @__PURE__ */ new Map();
	constructor(e) {
		let t = new DOMParser().parseFromString(e, "image/svg+xml");
		for (let e of t.querySelectorAll("[id]")) this.templates.set(e.id, e);
	}
	create(e, t, n, r) {
		let i = [];
		for (let r of A_) {
			let a = t[`arm${r}`];
			if (a === void 0) continue;
			let o = {
				...a,
				number: r
			};
			e.append(this.createArm(o, n)), i.push(o);
		}
		for (let t of r) e.append(this.createElement({
			sourceId: t,
			targetId: t
		}));
		return i;
	}
	createArm(e, t) {
		let { source: n, rotation: r } = j_[e.number], i = this.createElement({
			sourceId: $.armGroup(n),
			targetId: $.armGroup(e.number),
			children: t(e)
		});
		i.setAttribute("transform", `rotate(${r} 700 700)`);
		let a = i.querySelector(`#${$.armInnerNumber(e.number)}`);
		if (a) {
			let t = a.querySelector("circle");
			if (!t) throw Error(`Nummernkreis für Knotenarm ${e.number} fehlt.`);
			a.setAttribute("transform", `rotate(${-r} ${t.cx.baseVal.value} ${t.cy.baseVal.value})`);
		}
		let o = i.querySelector(`#${$.armOuterNumber(e.number)}`);
		if (o) {
			let e = Number(o.getAttribute("x")), t = Number(o.getAttribute("y"));
			o.setAttribute("transform", `rotate(${-r} ${e} ${t})`);
		}
		return i;
	}
	createElement(e) {
		let t = this.templates.get(e.sourceId);
		if (!t) throw Error(`[KnotenarmFactory] SVG-Element "${e.sourceId}" nicht gefunden. Ziel-ID: "${e.targetId}"`);
		let n = t.cloneNode(e.children === void 0);
		n.id = e.targetId;
		for (let t of e.children ?? []) n.append(this.createElement(t));
		return n;
	}
}, H_ = /* @__PURE__ */ qr({
	__name: "FjsBelastungsplanClickable.ce",
	props: kc(O_),
	emits: [
		"print",
		"validation-error",
		"element-click"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = /* @__PURE__ */ sn(), o, s, c = new V_(k_), l = new hc((e) => {
			i("element-click", e);
		}), u = ls(() => O_.safeParse(r));
		function d(e) {
			if (!(e.target instanceof Element)) return;
			let t = e.target.closest("svg [id]")?.id;
			t && l.handleClick(t);
		}
		async function f() {
			let e = u.value;
			if (!e.success) {
				i("validation-error", Ac(e.error));
				return;
			}
			let t = e.data;
			if (await Hn(), o = Dc(a.value, mc, "FJS"), !o) throw Error("[FJS Clickable] SVG konnte nicht erstellt werden.");
			let n = c.create(o, t, (e) => R_.elements(e), R_.staticIds);
			Ec(o, t.metadata, t.legend, t.showNorthArrow), s = new gc(o), new B_(s).render(t, n), i("print", Oc(o));
		}
		function p() {
			if (!o) throw Error("[FJS Clickable] SVG noch nicht initialisiert.");
			return Oc(o);
		}
		return t({
			exportSvg: p,
			setColor: (e, t) => s?.color(e, t),
			setActive: (e, t, n, r) => s?.color(e, t ? n : r)
		}), li(() => {
			f();
		}), Ir(r, () => {
			f();
		}, { deep: !0 }), (e, t) => (uo(), go("div", {
			ref_key: "svgContainer",
			ref: a,
			style: he({ width: u.value.data?.size }),
			onClick: d
		}, null, 4));
	}
});
// src/fjs/api/FjsBelastungsplanProps.ts
function U_(e) {
	let t = jg(d_[e]), n = S_.extend({
		compassDirection: t,
		direction: jg(t_),
		color: X().optional(),
		trafficCount: p_.optional()
	});
	return v_.extend({
		movements: xg(n),
		totalTrafficCount: p_.optional(),
		trafficCountsBySide: kg(t, dg().nonnegative()).optional()
	}).superRefine(w_);
}
// src/fjs/fjs-belastungsplan-clickable.ts
b_.extend({
	arm1: U_(1).optional(),
	arm2: U_(2).optional(),
	arm3: U_(3).optional(),
	arm4: U_(4).optional(),
	arm5: U_(5).optional(),
	arm6: U_(6).optional(),
	arm7: U_(7).optional(),
	arm8: U_(8).optional()
}), customElements.define("fjs-belastungsplan-clickable", /* @__PURE__ */ tc(H_));
export { Q as CompassDirection, d_ as FJS_ALLOWED_SIDES, n_ as FJS_DIRECTIONS, O_ as FjsClickableSchema, t_ as FjsDirection };
