"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

const flavors = [
	{
		id: 1,
		name: "Classic Qoqer",
		tagline: "The Original",
		description:
			"Lightly salted, perfectly golden, and irresistibly crunchy. The recipe that started it all.",
		image: "/images/qoqer-board.png",
		badges: ["All Natural", "Lightly Salted", "Hand Fried", "Vegan"],
		bgColor: "from-[#E0A235]/20 via-[#E0A235]/10 to-transparent",
		accentColor: "#E0A235",
	},
	{
		id: 2,
		name: "Honey Glazed",
		tagline: "Sweet & Sticky",
		description:
			"Dipped in pure Ethiopian honey and dusted with sesame. A sweet treat for any time of day.",
		image: "/images/qoqer-tea.jpeg",
		badges: ["Real Honey", "Sesame", "Hand Fried", "No Additives"],
		bgColor: "from-[#D98A2B]/20 via-[#D98A2B]/10 to-transparent",
		accentColor: "#D98A2B",
	},
	{
		id: 3,
		name: "Berbere Spiced",
		tagline: "Savory Kick",
		description:
			"Tossed in our signature berbere spice blend for a bold, warming heat. Bold flavour, big crunch.",
		image: "/images/qoqer-basket.jpg",
		badges: ["Berbere Blend", "Spicy", "Hand Fried", "Vegan"],
		bgColor: "from-[#C65A2E]/20 via-[#C65A2E]/10 to-transparent",
		accentColor: "#C65A2E",
	},
]

const slideVariants: any = {
	enter: (direction: number) => ({
		x: direction > 0 ? 200 : -200,
		opacity: 0,
	}),
	center: {
		x: 0,
		opacity: 1,
		transition: { duration: 0.5, ease: "easeOut" },
	},
	exit: (direction: number) => ({
		x: direction > 0 ? -200 : 200,
		opacity: 0,
		transition: { duration: 0.4, ease: "easeOut" },
	}),
}

export function FlavorCarousel() {
	const [currentIndex, setCurrentIndex] = useState(0)
	const [[page, direction], setPage] = useState([0, 0])
	const currentFlavor = flavors[currentIndex]

	const paginate = (newDirection: number) => {
		const newIndex =
			(currentIndex + newDirection + flavors.length) % flavors.length
		setCurrentIndex(newIndex)
		setPage([page + newDirection, newDirection])
	}

	const nextFlavor = () => paginate(1)
	const prevFlavor = () => paginate(-1)

	return (
		<section
			id="biscuits"
			className="relative py-16 bg-[#FBF3E3] overflow-hidden"
		>
			<motion.div
				className={`absolute inset-0 bg-gradient-to-br ${currentFlavor.bgColor}`}
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.6, ease: "easeOut" }}
				key={currentFlavor.id}
			/>

			<div className="relative z-10 max-w-7xl mx-auto px-6">
				<motion.div
					initial={{ opacity: 0, y: 24 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, ease: "easeOut" }}
					className="text-center mb-10"
				>
					<span className="text-[#2A1810]/60 text-xs tracking-widest font-medium">
						OUR BISCUITS
					</span>
					<h2 className="text-3xl md:text-5xl font-serif font-black text-[#2A1810] tracking-tight mt-2">
						Pick Your{" "}
						<span style={{ color: currentFlavor.accentColor }}>Crunch</span>
					</h2>
				</motion.div>

				{/* Carousel */}
				<div className="relative">
					<div className="flex items-center justify-center gap-6">
						<motion.button
							onClick={prevFlavor}
							aria-label="Previous biscuit"
							className="hidden md:flex w-12 h-12 rounded-full border-2 border-[#2A1810] items-center justify-center hover:bg-[#2A1810] hover:text-[#FBF3E3] transition-colors"
							whileTap={{ scale: 0.9 }}
						>
							<ChevronLeft className="w-5 h-5" />
						</motion.button>

						<AnimatePresence mode="wait" custom={direction}>
							<motion.div
								key={currentFlavor.id}
								custom={direction}
								variants={slideVariants}
								initial="enter"
								animate="center"
								exit="exit"
								className="relative w-full max-w-3xl"
							>
								<div className="bg-[#FFFDF7] rounded-3xl p-6 md:p-8 border-2 border-[#2A1810]/10 shadow-xl">
									<div className="grid md:grid-cols-2 gap-6 items-center">
										<motion.div
											className="relative aspect-square flex items-center justify-center rounded-2xl overflow-hidden"
											whileHover={{ scale: 1.03 }}
											transition={{ duration: 0.3 }}
										>
											<Image
												src={currentFlavor.image || "/placeholder.svg"}
												alt={currentFlavor.name}
												fill
												className="object-cover"
											/>
										</motion.div>

										<div className="space-y-4">
											<div>
												<span
													className="text-xs tracking-widest font-semibold"
													style={{ color: currentFlavor.accentColor }}
												>
													{currentFlavor.tagline}
												</span>
												<h3 className="text-3xl md:text-4xl font-serif font-black text-[#2A1810] tracking-tight mt-1">
													{currentFlavor.name}
												</h3>
											</div>

											<p className="text-sm text-[#2A1810]/70 leading-relaxed">
												{currentFlavor.description}
											</p>

											<div className="flex flex-wrap gap-2">
												{currentFlavor.badges.map((badge) => (
													<span
														key={badge}
														className="px-2.5 py-1 bg-[#2A1810]/5 rounded-full text-xs text-[#2A1810]/70"
													>
														{badge}
													</span>
												))}
											</div>

											<motion.button
												className="px-6 py-3 rounded-full font-bold text-sm tracking-wide w-full md:w-auto"
												whileHover={{ scale: 1.02 }}
												whileTap={{ scale: 0.98 }}
												transition={{ duration: 0.2 }}
												style={{
													backgroundColor: currentFlavor.accentColor,
													color: "#2A1810",
												}}
											>
												Order Now
											</motion.button>
										</div>
									</div>
								</div>
							</motion.div>
						</AnimatePresence>

						<motion.button
							onClick={nextFlavor}
							aria-label="Next biscuit"
							className="hidden md:flex w-12 h-12 rounded-full border-2 border-[#2A1810] items-center justify-center hover:bg-[#2A1810] hover:text-[#FBF3E3] transition-colors"
							whileTap={{ scale: 0.9 }}
						>
							<ChevronRight className="w-5 h-5" />
						</motion.button>
					</div>

					<div className="flex md:hidden justify-center gap-4 mt-6">
						<motion.button
							onClick={prevFlavor}
							aria-label="Previous biscuit"
							className="w-10 h-10 rounded-full border-2 border-[#2A1810] flex items-center justify-center"
							whileTap={{ scale: 0.9 }}
						>
							<ChevronLeft className="w-4 h-4" />
						</motion.button>
						<motion.button
							onClick={nextFlavor}
							aria-label="Next biscuit"
							className="w-10 h-10 rounded-full border-2 border-[#2A1810] flex items-center justify-center"
							whileTap={{ scale: 0.9 }}
						>
							<ChevronRight className="w-4 h-4" />
						</motion.button>
					</div>

					<div className="flex justify-center gap-2 mt-6">
						{flavors.map((flavor, index) => (
							<motion.button
								key={flavor.id}
								aria-label={`Go to ${flavor.name}`}
								onClick={() => {
									const newDirection = index > currentIndex ? 1 : -1
									setCurrentIndex(index)
									setPage([index, newDirection])
								}}
								className="h-2 rounded-full transition-all"
								style={{
									backgroundColor:
										index === currentIndex
											? flavor.accentColor
											: "#2A181020",
								}}
								animate={{ width: index === currentIndex ? 28 : 10 }}
								transition={{ duration: 0.3 }}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}
