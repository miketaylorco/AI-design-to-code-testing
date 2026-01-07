import arrowIcon from '../assets/icons/arrow-left.svg';

export default function IconArrowLeft({ className = '' }) {
  return (
    <div className={`icon-arrow-left ${className}`} style={{ position: 'relative', width: '24px', height: '24px' }}>
      <div style={{
        position: 'absolute',
        inset: '20.83% 12.5%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <img src={arrowIcon} alt="" style={{ width: '18px', height: '14px', transform: 'rotate(180deg) scaleY(-1)' }} />
      </div>
    </div>
  );
}
