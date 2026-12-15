import { CgArrowTopRight } from "react-icons/cg";

export default function Social() {
    return (
        <div className="group flex md:flex-row flex-col items-center gap-5 pt-5">
            <p className="text-xs uppercase tracking-widest italic font-extrabold shadow-2xl text-[#280900]"> Connect with me</p>
            <div className='flex items-center justify-center gap-2'>
                <a href="https://github.com/olajidepraisekehinde-coder"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#493126] group-hover:text-[#A9512B] group-hover:underline transition-colors font-medium">
                    GitHub
                </a>
                <span className='bg-blue-600 p-1 rounded-md aspect-square'><CgArrowTopRight /></span>
            </div>

            <div className='flex items-center justify-center gap-2'>
                <a href="https://www.linkedin.com/in/olajide-praise-kehinde-610565411"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#493126] hover:text-[#A9512B] transition-colors font-medium">
                    LinkedIn
                </a>
                <span className='bg-blue-600 p-1 rounded-md aspect-square'><CgArrowTopRight /></span>
            </div>
        </div>
    )
}
