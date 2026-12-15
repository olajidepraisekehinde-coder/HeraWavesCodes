
import React from 'react'
import projects from '../utilis/projects'
import logo from "../assets/logo2.webp"
import { Link } from 'react-router-dom'
import { CgArrowDown, CgArrowRight, CgArrowTopRight, CgArrowUp } from 'react-icons/cg'
export default function ProjectHero() {
	return (
		<section>
			<div
				id="projects"
				className="relative overflow-hidden px-6 lg:px-16 py-28 bg-[white]/80" >
				<div className="max-w-7xl mx-auto">
					<div className="space-y-32 ">
						{projects.slice(0, 3).map((project, index) => {
							const reverse = index % 2 !== 0
							return (
								<article
									key={project.number || project.name}
									className="group relative">

									<div className={`grid lg:grid-cols-12 gap-10 lg:gap-14 items-center`}>

										<div className={`md:col-span-4 ${reverse ? 'md:order-2' : ''}`}>

											<div className="flex items-center gap-4 mb-8">
												<span className="font-serif italic text-5xl text-[#C47B4A]/70">
													0{index + 1}
												</span>

												<span className="h-px w-16 bg-[#C47B4A]/50"></span>

												<span className="uppercase tracking-[0.25em] text-[10px] text-[#A87954]">
													{project.category}
												</span>
											</div>

											<h3 className="font-serif text-5xl text-shadow-lg/30 font-bold md:text-6xl text-[#A9512B] leading-tight group-hover:text-[#35170D] transition-colors duration-500">
												{project.name}
												<span className="text-[#C47B4A] italic">.</span>
											</h3>

											<p className="text-[#A9512B] leading-8 mt-6 max-w-sm text-sm">
												{project.description}
											</p>

											<div className="flex flex-wrap gap-2 mt-7 max-w-sm">
												{project.stack.map((tech) => (
													<span
														key={tech}
														className="text-[10px] uppercase tracking-wider text-[#A9512B] border border-[#D8BFA0] px-3 py-2 rounded-full">
														{tech}
													</span>
												))}
											</div>

											<div className="flex items-center gap-7 mt-9">
												{project.github && (
													<a
														href={project.github}
														target="_blank"
														rel="noopener noreferrer"
														className="text-xs uppercase tracking-widest text-[#1c0400] border-b border-[#A87954] pb-2 hover:text-[#A9512B] transition"  >
														Source Code ↗
													</a>
												)}

												{project.live && (
													<a
														href={project.live}
														target="_blank"
														rel="noopener noreferrer"
														className="text-xs uppercase tracking-widest border-b border-[#A87954] pb-2 text-[#1c0400] hover:text-[#C47B4A] transition" >
														Live Website

														<span className="group-hover:translate-x-1 transition-transform">
															<CgArrowTopRight />
														</span>
													</a>
												)}
											</div>
										</div>

										<div className={`max-w-xl m-auto md:col-span-8 ${reverse ? 'md:order-1' : ''}`}>

											<div className={`relative overflow-hidden bg-[#EED8C3] rounded-bl-4xl rounded-tr-4xl h-75 md:h-120 lg:h-135 ${reverse ? 'lg:mr-8' : 'lg:ml-8'}`}>

												<div className="absolute top-5 left-5 z-10 text-[#F5EEE5] text-[10px] uppercase tracking-[0.3em] bg-[#35170D]/70 px-4 py-3 backdrop-blur-sm">
													Featured Work / 0{index + 1}
												</div>

												<img
													src={project.image}
													alt={`${project.name} project preview`}
													loading="lazy"
													className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />

												<div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#35170D]/30 to-transparent pointer-events-none"></div>
											</div>
										</div>
									</div>

									<div className="mt-12 border-b border-[#D8BFA0]"></div>

								</article>
							)
						})}

					</div>

					<div className='py-12'>
						<div className="max-w-7xl mx-auto mt-30 relative overflow-hidden bg-[#2f0b00] px-8 py-10 md:p-12 rounded-4xl shadow-2xl">
							<div className="absolute -right-20 -top-32 w-96 h-96 rounded-full border border-[#D8BFA0]/10"></div>
							<div className="absolute -right-10 -top-20 w-72 h-72 rounded-full border border-[#D8BFA0]/10"></div>
							<div className="relative z-10 flex flex-col md:flex-row justify-center items-center gap-15">
								<img
									src={logo}
									alt="logo"
									loading='lazy'
									className='w-80 object-cover rounded-full'
								/>

								<div className='space-y-5'>
									<div className='text-center'>

										<p className="uppercase tracking-[0.35em] text-[10px] text-[#D8BFA0] mb-6">
											Beyond the portfolio
										</p>

										<h3 className="font-serif text-3xl lg:text-6xl text-[#F5EEE5] leading-tight">
											Good ideas deserve{" "}
											<span className="italic text-[#D8BFA0]">
												exceptional execution.
											</span>
										</h3>
									</div>

									<div className='text-center'>

										<Link
											to="/contact"
											className="rounded-full inline-flex items-center justify-center gap-4 bg-[#D8BFA0] text-[#35170D] px-8 py-5 text-xs uppercase tracking-widest hover:bg-[#F5EEE5] transition duration-300" >
											Start a conversation <span>↗</span>
										</Link>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>

	)
}
