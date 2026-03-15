import React, { useRef, useState } from 'react'
import { projectData } from '../data/projectData'
import Slider from "react-slick";
import '../css/Projects.css'

const Projects = () => {
    const sliderRef = useRef(null);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAtStart, setIsAtStart] = useState(true);
    const [isAtEnd, setIsAtEnd] = useState(false);

    const settings = {
        dots: false,
        arrows: false,
        infinite: false,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        beforeChange: (oldIndex, newIndex) => {
            setCurrentSlide(newIndex);
            setIsAtStart(newIndex === 0);
            setIsAtEnd(newIndex >= projectData.length - 3);
        },
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 1,
                }
            }
        ]
    };

    const handlePrev = () => {
        sliderRef.current?.slickPrev();
    };

    const handleNext = () => {
        sliderRef.current?.slickNext();
    };

    const progressPercentage = (currentSlide / Math.max(projectData.length - 3, 1)) * 100;

    return (
        <section id="projects" className="projects-section">
            <div className="container projects-container">
                <div className='projects-header' data-aos="fade-up">
                    <h2 className="projects-title">Projects</h2>
                    <p className="projects-subtitle">Explore my latest work and creations</p>
                </div>
                
                {/* Slider Container */}
                <div className='projects-wrapper' data-aos="fade-up" data-aos-delay="150">
                    <Slider ref={sliderRef} {...settings}>
                        {projectData.map((project, index) => {
                            return (
                                <div key={index} className='px-3'>
                                    <div className='project-item'>
                                        {/* Image Container */}
                                        <div className='project-image-container'>
                                            <img 
                                                src={project.image} 
                                                alt={project.heading} 
                                                className='project-image'
                                            />
                                            <div className='project-overlay'></div>
                                        </div>

                                        {/* Content Container */}
                                        <div className='project-info'>
                                            <div>
                                                <h3 className="project-heading">
                                                    {project.heading}
                                                </h3>
                                                <p className="project-description">
                                                    {project.description}
                                                </p>
                                            </div>

                                            {/* Links */}
                                            <div className="project-links">
                                                <a 
                                                    href={project.links.github} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer" 
                                                    className="project-link project-link-github"
                                                >
                                                    GitHub
                                                </a>
                                                <a 
                                                    href={project.links.live} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer" 
                                                    className="project-link project-link-live"
                                                >
                                                    Live Demo
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </Slider>
                </div>

                {/* Progress Bar */}
                <div className='progress-wrapper'>
                    <div className='progress-bar-bg'>
                        <div 
                            className='progress-bar-fill'
                            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                        ></div>
                    </div>
                </div>

                {/* Navigation Arrows - Left and Right */}
                <div className='navigation-container'>
                    <button
                        onClick={handlePrev}
                        disabled={isAtStart}
                        className='nav-button'
                        aria-label="Previous slide"
                    >
                        <svg fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' d='M15 19l-7-7 7-7' />
                        </svg>
                    </button>

                    <div className='nav-spacer'></div>

                    <button
                        onClick={handleNext}
                        disabled={isAtEnd}
                        className='nav-button'
                        aria-label="Next slide"
                    >
                        <svg fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' d='M9 5l7 7-7 7' />
                        </svg>
                    </button>
                </div>

                {/* Slide Counter */}
                <div className='slide-counter'>
                    <span className='slide-counter-current'>{currentSlide + 1}</span>
                    <span className='slide-counter-separator'>/</span>
                    <span>{Math.max(projectData.length, 1)}</span>
                </div>
            </div>
        </section>
    )
}

export default Projects