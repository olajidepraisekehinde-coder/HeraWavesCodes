import { Link } from 'react-router-dom';
import services from '../utilis/services';

export default function Service() {
    return (
        <main>
            <section
                className="pt-32 pb-20 px-6 lg:px-20"
                style={{ backgroundColor: '#F5EEE5' }} >
                <p
                    className="text-xs tracking-widest uppercase font-medium mb-6"
                    style={{ color: '#A9512B' }} >
                    What I Offer
                </p>

                <h1
                    className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-tight mb-6"
                    style={{ color: '#35170D' }}
                >
                    Services designed
                    <br />
                    <em className="italic" style={{ color: '#A87954' }}>
                        for impact.
                    </em>
                </h1>

                <div
                    className="w-16 border-t mb-6"
                    style={{ borderColor: '#D8BFA0' }}
                />

                <p
                    className="text-base lg:text-lg max-w-xl leading-8"
                    style={{ color: '#493126' }}
                >
                    Every service is crafted with precision, delivered with purpose.
                </p>
            </section>

            <div>
                {services.map((service, index) => {
                    const isIvory = index % 2 === 0;
                    const bg = isIvory ? '#F5EEE5' : '#35170D';
                    const textMain = isIvory ? '#35170D' : '#F5EEE5';
                    const textSub = isIvory ? '#493126' : '#D8BFA0';
                    const accent = isIvory ? '#A9512B' : '#EED8C3';
                    const numColor = isIvory ? '#35170D' : '#F5EEE5';
                    const tagBorder = isIvory ? '#D8BFA0' : 'rgba(216,191,160,0.3)';
                    const tagText = isIvory ? '#493126' : '#D8BFA0';
                    const divider = isIvory ? 'rgba(216,191,160,0.3)' : 'rgba(216,191,160,0.15)';

                    return (
                        <section
                            key={service.number}
                            className="py-16 lg:py-20 px-6 lg:px-20"
                            style={{
                                backgroundColor: bg,
                                borderTop: `1px solid ${divider}`,
                            }}
                        >
                            <div className="grid lg:grid-cols-12 gap-8 items-start">
                                {/* LEFT — oversized number */}
                                <div className="lg:col-span-1 flex lg:block">
                                    <span
                                        className="font-serif italic text-[6rem] leading-none select-none"
                                        style={{ color: numColor, opacity: 0.18 }}
                                    >
                                        {service.number}
                                    </span>
                                </div>

                                {/* MIDDLE — title + highlight */}
                                <div className="lg:col-span-5">
                                    <h2
                                        className="font-serif font-bold text-2xl lg:text-3xl mb-3 leading-snug"
                                        style={{ color: textMain }}
                                    >
                                        {service.title}
                                    </h2>
                                    <p
                                        className="italic text-sm lg:text-base leading-7"
                                        style={{ color: accent }}
                                    >
                                        {service.highlight}
                                    </p>
                                </div>

                                {/* RIGHT — description + tech tags */}
                                <div className="lg:col-span-6">
                                    <p
                                        className="text-sm leading-8 mb-5"
                                        style={{ color: textSub }}
                                    >
                                        {service.description}
                                    </p>

                                    <div className="flex flex-wrap gap-y-2">
                                        {service.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="text-[10px] uppercase tracking-wider px-3 py-1 mr-2 mt-1 inline-block"
                                                style={{
                                                    border: `1px solid ${tagBorder}`,
                                                    color: tagText,
                                                }}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>
                    );
                })}
            </div>

            <section
                className="py-24 px-6 lg:px-20 text-center"
                style={{ backgroundColor: '#EED8C3' }}  >
                <h2
                    className="font-serif text-4xl lg:text-5xl font-bold mb-5 leading-tight"
                    style={{ color: '#35170D' }}>
                    Have a project in mind?
                </h2>

                <p
                    className="text-base lg:text-lg leading-8 max-w-lg mx-auto mb-10"
                    style={{ color: '#493126' }}
                >
                    Let&apos;s discuss your goals and build something that makes a
                    difference.
                </p>

                <Link
                    to="/contact"
                    className="inline-block px-10 py-4 rounded-full font-medium text-sm tracking-wide transition-opacity hover:opacity-80"
                    style={{ backgroundColor: '#35170D', color: '#F5EEE5' }}
                >
                    Start a Conversation
                </Link>
            </section>
        </main>
    );
}
