import { Link } from 'react-router-dom';

function EmptyState({
    icon = 'bi-inbox',
    title = 'No data found',
    message = 'There is nothing to display.',
    buttonText,
    buttonLink
}) {
    return (
        <div className="text-center py-5">
            <i className={`bi ${icon} display-1 text-secondary`}></i>

            <h4 className="mt-3">{title}</h4>

            <p className="text-muted">{message}</p>

            {buttonText && buttonLink && (
                <Link to={buttonLink} className="btn btn-primary">
                    {buttonText}
                </Link>
            )}
        </div>
    );
}

export default EmptyState;